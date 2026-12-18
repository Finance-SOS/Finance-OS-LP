import React, { useEffect, useRef, useState } from 'react';

const EXPO_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';
const EDITORIAL_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function easeOutExpo(t: number): number {
  const x = clamp01(t);
  return x === 1 ? 1 : 1 - Math.pow(2, -8 * x);
}

/**
 * Computes damped, butter-smooth scroll progress (0 -> 1) as an element travels
 * from `startViewportRatio` (e.g. 0.92 = near bottom of screen) to `endViewportRatio`
 * (e.g. 0.36 = upper-middle of screen). Matches Caspian's scroll-linked choreography.
 */
export function useScrollProgress(options?: {
  start?: number;
  end?: number;
  damp?: number;
}) {
  const start = options?.start ?? 0.92;
  const end = options?.end ?? 0.34;
  const damp = options?.damp ?? 0.16;

  const ref = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let current = 0;
    let target = 0;
    let rafId = 0;
    let initialized = false;

    const measure = () => {
      const node = ref.current;
      if (!node) return 0;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const startY = vh * start;
      const endY = vh * end;
      const raw = (startY - rect.top) / Math.max(1, startY - endY);
      return clamp01(raw);
    };

    const tick = () => {
      const diff = target - current;
      if (Math.abs(diff) < 0.0015) {
        current = target;
        setProgress(current);
        rafId = 0;
        return;
      }
      current += diff * damp;
      setProgress(current);
      rafId = window.requestAnimationFrame(tick);
    };

    const update = () => {
      target = measure();
      if (!initialized) {
        initialized = true;
        current = target;
        setProgress(current);
        return;
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [start, end, damp]);

  return { ref, progress };
}

/**
 * Triggers once an element actually enters the readable lower-middle zone of the viewport
 * (rootMargin -18% bottom), so animations play RIGHT IN FRONT OF THE USER instead of
 * finishing off-screen. Re-arms cleanly if the user scrolls well back above the element.
 */
export function useReveal(options?: {
  immediate?: boolean;
  threshold?: number;
  rootMargin?: string;
  rearmAbove?: boolean;
}) {
  const immediate = options?.immediate ?? false;
  const threshold = options?.threshold ?? 0.12;
  const rootMargin = options?.rootMargin ?? '0px 0px -18% 0px';
  const rearmAbove = options?.rearmAbove ?? true;

  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    if (immediate) {
      let raf2 = 0;
      const raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => setVisible(true));
      });
      return () => {
        window.cancelAnimationFrame(raf1);
        window.cancelAnimationFrame(raf2);
      };
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            if (!rearmAbove) observer.disconnect();
          } else if (rearmAbove && entry.boundingClientRect.top > window.innerHeight * 0.96) {
            // Re-arm only when element has scrolled back below the viewport
            setVisible(false);
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate, threshold, rootMargin, rearmAbove]);

  return { ref, visible };
}

/**
 * Lenis-style buttery smooth wheel & anchor scrolling on desktop,
 * and keeps the browser address bar clean (no #section hashes) on all devices.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    let targetY = window.scrollY;
    let currentY = window.scrollY;
    let rafId = 0;
    let isAnimating = false;

    const cleanUrlHash = () => {
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    };

    const hasScrollableParent = (el: HTMLElement | null, deltaY: number): boolean => {
      let node = el;
      while (node && node !== document.body && node !== document.documentElement) {
        const style = window.getComputedStyle(node);
        const overflowY = style.overflowY;
        const canScroll =
          (overflowY === 'auto' || overflowY === 'scroll') &&
          node.scrollHeight > node.clientHeight + 2;
        if (canScroll) {
          const atTop = node.scrollTop <= 0 && deltaY < 0;
          const atBottom =
            node.scrollTop + node.clientHeight >= node.scrollHeight - 1 && deltaY > 0;
          if (!atTop && !atBottom) return true;
        }
        node = node.parentElement;
      }
      return false;
    };

    const tick = () => {
      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.4) {
        currentY = targetY;
        window.scrollTo({ top: currentY, behavior: 'instant' as ScrollBehavior });
        isAnimating = false;
        rafId = 0;
        return;
      }
      currentY += diff * 0.095;
      window.scrollTo({ top: currentY, behavior: 'instant' as ScrollBehavior });
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!isAnimating) {
        isAnimating = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const scrollToTargetY = (nextY: number) => {
      if (isCoarsePointer) {
        window.scrollTo({ top: nextY, behavior: 'smooth' });
        return;
      }
      currentY = window.scrollY;
      targetY = nextY;
      startLoop();
    };

    const scrollToHash = (hash: string): boolean => {
      if (hash === '#') {
        scrollToTargetY(0);
        cleanUrlHash();
        return true;
      }

      const dest = document.querySelector(hash);
      if (!dest) return false;
      const rect = dest.getBoundingClientRect();
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const offsetTop = Math.max(0, Math.min(maxScroll, window.scrollY + rect.top - 72));
      scrollToTargetY(offsetTop);
      cleanUrlHash();
      return true;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey || e.defaultPrevented) return;
      if (hasScrollableParent(e.target as HTMLElement | null, e.deltaY)) return;

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return;

      e.preventDefault();
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
      // Normalize line-mode wheel deltas
      const multiplier = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerHeight : 1;
      targetY = Math.max(0, Math.min(maxScroll, targetY + e.deltaY * multiplier));
      startLoop();
    };

    // Smooth glide for internal #anchor clicks without polluting the address bar
    const onAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash) return;

      if (scrollToHash(hash)) {
        e.preventDefault();
      }
    };

    const onHashChange = () => {
      const hash = window.location.hash;
      if (hash) {
        if (!scrollToHash(hash)) {
          cleanUrlHash();
        }
      }
    };

    const syncFromNative = () => {
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    const cancelMomentum = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      isAnimating = false;
      currentY = window.scrollY;
      targetY = window.scrollY;
    };

    // Clean any initial #hash in the URL after navigating to its section
    if (window.location.hash) {
      const initialHash = window.location.hash;
      window.requestAnimationFrame(() => {
        if (!scrollToHash(initialHash)) {
          cleanUrlHash();
        }
      });
    }

    if (!isCoarsePointer) {
      window.addEventListener('wheel', onWheel, { passive: false });
      window.addEventListener('scroll', syncFromNative, { passive: true });
      window.addEventListener('pointerdown', cancelMomentum, { passive: true });
      window.addEventListener('keydown', cancelMomentum, { passive: true });
    }
    document.addEventListener('click', onAnchorClick);
    window.addEventListener('hashchange', onHashChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (!isCoarsePointer) {
        window.removeEventListener('wheel', onWheel);
        window.removeEventListener('scroll', syncFromNative);
        window.removeEventListener('pointerdown', cancelMomentum);
        window.removeEventListener('keydown', cancelMomentum);
      }
      document.removeEventListener('click', onAnchorClick);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);
}

export interface WordSegment {
  text: string;
  className?: string;
}

interface WordRevealProps {
  segments: WordSegment[];
  delay?: number;
  stagger?: number;
  duration?: number;
  blur?: boolean;
  immediate?: boolean;
  /** When false (default for scroll sections), ink-fill is scrubbed smoothly 1:1 with scroll progress */
  scrollLinked?: boolean;
  ghostOpacity?: number;
  className?: string;
}

function tokenizeSegments(segments: WordSegment[]) {
  const tokens: Array<{ word: string; className?: string; trailingSpace: boolean }> = [];
  segments.forEach((seg, segIdx) => {
    const parts = seg.text.split(' ');
    parts.forEach((part, partIdx) => {
      if (part === '' && partIdx === 0 && segIdx > 0) {
        if (tokens.length > 0) tokens[tokens.length - 1].trailingSpace = true;
        return;
      }
      if (part === '') return;
      const isLastInSeg = partIdx === parts.length - 1;
      const hasTrailing = !isLastInSeg || seg.text.endsWith(' ');
      tokens.push({
        word: part,
        className: seg.className,
        trailingSpace: hasTrailing,
      });
    });
  });
  return tokens;
}

/**
 * Caspian signature editorial headline transition:
 * Words start in ghost-ink opacity (~0.15) — NEVER bouncing — and illuminate
 * left-to-right to full opacity (1.0).
 * - Above the fold (`immediate`): timed cinematic sweep on mount.
 * - Below the fold (`scrollLinked`, default true): directly driven by scroll progress!
 */
export const WordReveal: React.FC<WordRevealProps> = ({
  segments,
  delay = 140,
  stagger = 145,
  duration = 700,
  blur = false,
  immediate = false,
  scrollLinked = !immediate,
  ghostOpacity = 0.15,
  className = '',
}) => {
  const tokens = tokenizeSegments(segments);
  const { ref: scrollRef, progress } = useScrollProgress({ start: 0.9, end: 0.36, damp: 0.18 });
  const { ref: revealRef, visible } = useReveal({ immediate, rearmAbove: !immediate });

  if (scrollLinked) {
    const count = Math.max(1, tokens.length);
    return (
      <span ref={scrollRef} className={`block ${className}`}>
        {tokens.map((tok, i) => {
          // Overlapping word sweep window across 0 -> 1 scroll progress
          const wordStart = (i / count) * 0.72;
          const wordEnd = wordStart + 0.28;
          const localT = clamp01((progress - wordStart) / (wordEnd - wordStart));
          const eased = easeOutExpo(localT);
          const opacity = ghostOpacity + (1 - ghostOpacity) * eased;
          const blurPx = blur ? (1 - eased) * 3.5 : 0;

          return (
            <React.Fragment key={`${tok.word}-${i}`}>
              <span
                className={`inline-block ${tok.className ?? ''}`}
                style={{
                  opacity,
                  filter: blur && blurPx > 0.05 ? `blur(${blurPx.toFixed(2)}px)` : undefined,
                }}
              >
                {tok.word}
              </span>
              {tok.trailingSpace ? ' ' : null}
            </React.Fragment>
          );
        })}
      </span>
    );
  }

  return (
    <span ref={revealRef} className={`block ${className}`}>
      {tokens.map((tok, i) => (
        <React.Fragment key={`${tok.word}-${i}`}>
          <span
            className={`inline-block will-change-[opacity,filter] ${tok.className ?? ''}`}
            style={{
              opacity: visible ? 1 : ghostOpacity,
              filter: blur ? (visible ? 'blur(0px)' : 'blur(4px)') : undefined,
              transitionProperty: blur ? 'opacity, filter' : 'opacity',
              transitionDuration: `${duration}ms`,
              transitionTimingFunction: EDITORIAL_EASE,
              transitionDelay: `${delay + i * stagger}ms`,
            }}
          >
            {tok.word}
          </span>
          {tok.trailingSpace ? ' ' : null}
        </React.Fragment>
      ))}
    </span>
  );
};

interface GlyphWaveProps {
  text: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  immediate?: boolean;
  className?: string;
}

/**
 * Caspian signature KPI callout ("3.2x" in video 00:21 / 01:04):
 * Free-floating diagonal staircase wave — NOT clipped by overflow-hidden —
 * each glyph rises smoothly from +46px with staggered cadence.
 */
export const GlyphWave: React.FC<GlyphWaveProps> = ({
  text,
  delay = 80,
  stagger = 105,
  duration = 760,
  immediate = false,
  className = '',
}) => {
  const { ref, visible } = useReveal({ immediate, threshold: 0.15, rootMargin: '0px 0px -16% 0px' });
  const chars = Array.from(text);

  return (
    <span ref={ref} className={`inline-flex align-bottom ${className}`}>
      {chars.map((char, idx) => (
        <span
          key={`${char}-${idx}`}
          className="inline-block will-change-[transform,opacity]"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 44px, 0)',
            transitionProperty: 'transform, opacity',
            transitionDuration: `${duration}ms`,
            transitionTimingFunction: EXPO_OUT,
            transitionDelay: `${delay + idx * stagger}ms`,
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
};

interface MaskSlideProps {
  children: React.ReactNode;
  direction?: 'up' | 'left';
  delay?: number;
  duration?: number;
  immediate?: boolean;
  className?: string;
}

/**
 * Caspian crisp masked clip-up / wide horizontal slide-in (Hero "Book a demo" & SAP card logo).
 */
export const MaskSlide: React.FC<MaskSlideProps> = ({
  children,
  direction = 'up',
  delay = 0,
  duration = 680,
  immediate = false,
  className = '',
}) => {
  const { ref, visible } = useReveal({ immediate, threshold: 0.05 });
  const hiddenTransform =
    direction === 'left' ? 'translate3d(-64px, 0, 0)' : 'translate3d(0, 30px, 0)';
  const hiddenClip =
    direction === 'left' ? 'inset(-28px 100% -28px 0px)' : 'inset(0px -28px 100% -28px)';

  return (
    <div ref={ref} className={className}>
      <div
        style={{
          clipPath: visible ? 'inset(-28px -28px -28px -28px)' : hiddenClip,
          transition: `clip-path ${duration}ms ${EXPO_OUT} ${delay}ms`,
        }}
      >
        <div
          className="will-change-[transform,opacity]"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translate3d(0, 0, 0)' : hiddenTransform,
            transition: `transform ${duration}ms ${EXPO_OUT} ${delay}ms, opacity ${Math.round(duration * 0.8)}ms ${EDITORIAL_EASE} ${delay}ms`,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

interface LineRevealProps {
  orientation?: 'x' | 'y';
  origin?: 'left' | 'right' | 'top' | 'center';
  delay?: number;
  duration?: number;
  className?: string;
  lineClassName: string;
}

/**
 * Unclipped outer observer box + scaled inner hairline so IntersectionObserver always fires reliably.
 */
export const LineReveal: React.FC<LineRevealProps> = ({
  orientation = 'x',
  origin = 'left',
  delay = 0,
  duration = 880,
  className = '',
  lineClassName,
}) => {
  const { ref, visible } = useReveal({ threshold: 0.01 });
  const transformOrigin =
    orientation === 'y'
      ? 'top center'
      : origin === 'right'
        ? 'right center'
        : origin === 'center'
          ? 'center'
          : 'left center';

  return (
    <div ref={ref} className={className}>
      <div
        className={`w-full h-full ${lineClassName}`}
        style={{
          transformOrigin,
          transform:
            orientation === 'y'
              ? visible
                ? 'scaleY(1)'
                : 'scaleY(0)'
              : visible
                ? 'scaleX(1)'
                : 'scaleX(0)',
          opacity: visible ? 1 : 0.2,
          transition: `transform ${duration}ms ${EXPO_OUT} ${delay}ms, opacity ${Math.round(duration * 0.7)}ms ${EDITORIAL_EASE} ${delay}ms`,
        }}
      />
    </div>
  );
};

interface ScrollHorizontalCardProps {
  children: React.ReactNode;
  /** Index in the horizontal track (0, 1, 2...) controls glide offset & lag */
  index: number;
  className?: string;
}

/**
 * Caspian signature horizontal card glide ("Trusted by leading brands", video 00:01 -> 00:02):
 * Cards sweep in from far off-right (+150px / +270px / +390px -> 0px) with subtle motion blur
 * clearing as the user scrolls through the section.
 */
export const ScrollHorizontalCard: React.FC<ScrollHorizontalCardProps> = ({
  children,
  index,
  className = '',
}) => {
  const { ref, progress } = useScrollProgress({ start: 0.96, end: 0.36, damp: 0.14 });
  const staggerStart = index * 0.14;
  const localT = clamp01((progress - staggerStart) / Math.max(0.25, 1 - staggerStart));
  const eased = easeOutExpo(localT);

  const startX = 140 + index * 115;
  const x = (1 - eased) * startX;
  const y = (1 - eased) * 18;
  const blurPx = (1 - eased) * 4.5;
  const opacity = 0.12 + 0.88 * clamp01(eased * 1.25);

  return (
    <div
      ref={ref}
      className={`will-change-[transform,opacity,filter] ${className}`}
      style={{
        opacity,
        transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`,
        filter: blurPx > 0.08 ? `blur(${blurPx.toFixed(2)}px)` : undefined,
      }}
    >
      {children}
    </div>
  );
};

interface ScrollDepthPanelProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Caspian atmospheric dark/hero panel settle driven smoothly by scroll:
 * Lifts from soft blurred scale(0.95) & washed opacity into crisp full presence.
 */
export const ScrollDepthPanel: React.FC<ScrollDepthPanelProps> = ({ children, className = '' }) => {
  const { ref, progress } = useScrollProgress({ start: 0.96, end: 0.42, damp: 0.14 });
  const eased = easeOutExpo(progress);
  const scale = 0.955 + 0.045 * eased;
  const y = (1 - eased) * 32;
  const blurPx = (1 - eased) * 7;
  const opacity = 0.25 + 0.75 * eased;

  return (
    <div
      ref={ref}
      className={`will-change-[transform,opacity,filter] ${className}`}
      style={{
        opacity,
        transform: `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`,
        filter: blurPx > 0.08 ? `blur(${blurPx.toFixed(2)}px)` : undefined,
      }}
    >
      {children}
    </div>
  );
};

interface ScrollRotateProps {
  children: React.ReactNode;
  degrees?: number;
  className?: string;
}

/**
 * Caspian Final CTA botanical asterisk: rotates smoothly with scroll progress.
 */
export const ScrollRotate: React.FC<ScrollRotateProps> = ({
  children,
  degrees = 95,
  className = '',
}) => {
  const { ref, progress } = useScrollProgress({ start: 1.05, end: -0.1, damp: 0.12 });
  const angle = progress * degrees;

  return (
    <div
      ref={ref}
      className={className}
      style={{ transform: `rotate(${angle.toFixed(2)}deg)` }}
    >
      {children}
    </div>
  );
};

export type RevealVariant =
  | 'fade-up'
  | 'fade'
  | 'ghost-fade'
  | 'blur-settle'
  | 'slide-right'
  | 'scale-pop'
  | 'clip-wipe-x'
  | 'line-x'
  | 'line-y';

interface RevealProps {
  children?: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  immediate?: boolean;
  threshold?: number;
  origin?: 'left' | 'right' | 'top' | 'center';
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Versatile reveal container tuned to Caspian's slow, cinematic, zero-bounce Expo-Out pacing.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  variant = 'fade-up',
  delay = 0,
  duration,
  immediate = false,
  threshold = 0.12,
  origin = 'left',
  className = '',
  style,
}) => {
  const { ref, visible } = useReveal({ immediate, threshold });

  const resolvedDuration =
    duration ??
    (variant === 'blur-settle'
      ? 920
      : variant === 'slide-right'
        ? 880
        : variant === 'clip-wipe-x'
          ? 1150
          : variant === 'scale-pop'
            ? 460
            : variant === 'line-x' || variant === 'line-y'
              ? 880
              : 740);

  let animStyle: React.CSSProperties = {};

  switch (variant) {
    case 'fade':
      animStyle = {
        opacity: visible ? 1 : 0,
        transition: `opacity ${resolvedDuration}ms ${EDITORIAL_EASE} ${delay}ms`,
      };
      break;
    case 'ghost-fade':
      animStyle = {
        opacity: visible ? 1 : 0.14,
        transition: `opacity ${resolvedDuration}ms ${EDITORIAL_EASE} ${delay}ms`,
      };
      break;
    case 'fade-up':
      animStyle = {
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 28px, 0)',
        transition: `transform ${resolvedDuration}ms ${EXPO_OUT} ${delay}ms, opacity ${Math.round(resolvedDuration * 0.85)}ms ${EDITORIAL_EASE} ${delay}ms`,
      };
      break;
    case 'blur-settle':
      animStyle = {
        opacity: visible ? 1 : 0.15,
        transform: visible ? 'translate3d(0, 0, 0) scale(1)' : 'translate3d(0, 20px, 0) scale(0.96)',
        filter: visible ? 'blur(0px)' : 'blur(9px)',
        transition: `transform ${resolvedDuration}ms ${EXPO_OUT} ${delay}ms, opacity ${resolvedDuration}ms ${EDITORIAL_EASE} ${delay}ms, filter ${resolvedDuration}ms ${EXPO_OUT} ${delay}ms`,
      };
      break;
    case 'slide-right':
      animStyle = {
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(96px, 14px, 0)',
        filter: visible ? 'blur(0px)' : 'blur(4px)',
        transition: `transform ${resolvedDuration}ms ${EXPO_OUT} ${delay}ms, opacity ${Math.round(resolvedDuration * 0.8)}ms ${EDITORIAL_EASE} ${delay}ms, filter ${resolvedDuration}ms ${EXPO_OUT} ${delay}ms`,
      };
      break;
    case 'scale-pop':
      animStyle = {
        opacity: visible ? 1 : 0,
        transform: visible ? 'scale(1)' : 'scale(0.84)',
        transition: `transform ${resolvedDuration}ms ${EXPO_OUT} ${delay}ms, opacity ${resolvedDuration}ms ${EDITORIAL_EASE} ${delay}ms`,
      };
      break;
    case 'clip-wipe-x':
      return (
        <div ref={ref} className={className} style={style}>
          <div
            className="w-full h-full"
            style={{
              clipPath: visible ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
              transition: `clip-path ${resolvedDuration}ms ${EXPO_OUT} ${delay}ms`,
            }}
          >
            {children}
          </div>
        </div>
      );
    case 'line-x':
      animStyle = {
        transformOrigin:
          origin === 'right' ? 'right center' : origin === 'center' ? 'center' : 'left center',
        transform: visible ? 'scaleX(1)' : 'scaleX(0)',
        opacity: visible ? 1 : 0.25,
        transition: `transform ${resolvedDuration}ms ${EXPO_OUT} ${delay}ms, opacity ${Math.round(resolvedDuration * 0.7)}ms ${EDITORIAL_EASE} ${delay}ms`,
      };
      break;
    case 'line-y':
      animStyle = {
        transformOrigin: 'top center',
        transform: visible ? 'scaleY(1)' : 'scaleY(0)',
        opacity: visible ? 1 : 0.25,
        transition: `transform ${resolvedDuration}ms ${EXPO_OUT} ${delay}ms, opacity ${Math.round(resolvedDuration * 0.7)}ms ${EDITORIAL_EASE} ${delay}ms`,
      };
      break;
  }

  return (
    <div ref={ref} className={className} style={{ ...animStyle, ...style }}>
      {children}
    </div>
  );
};

interface CountUpProps {
  value: number;
  duration?: number;
  delay?: number;
  immediate?: boolean;
  format?: (val: number) => string;
  className?: string;
}

/**
 * Caspian rolling tabular-numeral counter (170 -> 180 min, 39% -> 70%).
 * Interpolates smoothly on entrance AND live state updates.
 */
export const CountUp: React.FC<CountUpProps> = ({
  value,
  duration = 1150,
  delay = 0,
  immediate = false,
  format = (n) => Math.round(n).toString(),
  className = '',
}) => {
  const { ref, visible } = useReveal({ immediate, threshold: 0.15, rearmAbove: false });
  const [display, setDisplay] = useState<number>(0);
  const currentRef = useRef<number>(0);
  const hasPlayedRef = useRef<boolean>(false);

  useEffect(() => {
    if (!visible) return;

    const from = hasPlayedRef.current ? currentRef.current : 0;
    const to = value;
    const activeDelay = hasPlayedRef.current ? 0 : delay;
    const activeDuration = hasPlayedRef.current ? 520 : duration;
    hasPlayedRef.current = true;

    let rafId = 0;
    let startTime = 0;

    const timerId = window.setTimeout(() => {
      const step = (ts: number) => {
        if (!startTime) startTime = ts;
        const progress = Math.min(1, (ts - startTime) / activeDuration);
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -9 * progress);
        const nextVal = from + (to - from) * eased;
        currentRef.current = nextVal;
        setDisplay(nextVal);
        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          currentRef.current = to;
          setDisplay(to);
        }
      };
      rafId = window.requestAnimationFrame(step);
    }, activeDelay);

    return () => {
      window.clearTimeout(timerId);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [visible, value, duration, delay]);

  return (
    <span ref={ref} className={`font-mono-numbers ${className}`}>
      {format(display)}
    </span>
  );
};

interface StreamTextProps {
  text: string;
  wordDelayMs?: number;
  initialDelayMs?: number;
  className?: string;
}

/**
 * Caspian frosted-chat bubble left-to-right streaming text reveal.
 */
export const StreamText: React.FC<StreamTextProps> = ({
  text,
  wordDelayMs = 34,
  initialDelayMs = 100,
  className = '',
}) => {
  const words = text.split(' ');
  const [shownCount, setShownCount] = useState<number>(1);

  useEffect(() => {
    setShownCount(1);
    let intervalId = 0;
    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setShownCount((prev) => {
          if (prev >= words.length) {
            window.clearInterval(intervalId);
            return prev;
          }
          return prev + 1;
        });
      }, wordDelayMs);
    }, initialDelayMs);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [text, words.length, wordDelayMs, initialDelayMs]);

  return (
    <span className={className}>
      {words.map((w, idx) => (
        <span
          key={`${w}-${idx}`}
          style={{
            opacity: idx < shownCount ? 1 : 0,
            transition: `opacity 320ms ${EDITORIAL_EASE}`,
          }}
        >
          {w}
          {idx < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
};
