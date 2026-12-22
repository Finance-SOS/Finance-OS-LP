import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BentoFeatures } from './components/BentoFeatures';
import { ThemeShowcase } from './components/ThemeShowcase';
import { FreeToolsSection } from './components/FreeToolsSection';
import { SecuritySection } from './components/SecuritySection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { FaqAndCta } from './components/FaqAndCta';
import { useSmoothScroll } from './components/MotionPrimitives';
import { ACCENT_PRESETS, type AccentThemeId } from './lib/themes';

const VALID_ACCENTS = new Set<AccentThemeId>(ACCENT_PRESETS.map((p) => p.id));

export const App: React.FC = () => {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = localStorage.getItem('finance-os-lp-theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false;
  });

  const [accentTheme, setAccentTheme] = useState<AccentThemeId>(() => {
    if (typeof window === 'undefined') return 'teal';
    const saved = localStorage.getItem('finance-os-lp-accent') as AccentThemeId | null;
    return saved && VALID_ACCENTS.has(saved) ? saved : 'teal';
  });

  useSmoothScroll();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('theme-transitioning');
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('finance-os-lp-theme', isDark ? 'dark' : 'light');
    const t = window.setTimeout(() => root.classList.remove('theme-transitioning'), 200);
    return () => window.clearTimeout(t);
  }, [isDark]);

  useEffect(() => {
    document.documentElement.setAttribute('data-accent-theme', accentTheme);
    localStorage.setItem('finance-os-lp-accent', accentTheme);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      const preset = ACCENT_PRESETS.find((p) => p.id === accentTheme);
      metaTheme.setAttribute('content', isDark ? '#081a21' : preset?.hex ?? '#156773');
    }
  }, [accentTheme, isDark]);

  return (
    <div className="min-h-screen flex flex-col caspian-page-wash">
      <Navbar
        isDark={isDark}
        onToggleDark={() => setIsDark((prev) => !prev)}
        accentTheme={accentTheme}
        onChangeAccent={setAccentTheme}
      />
      <main className="flex-1">
        <Hero />
        <BentoFeatures />
        <ThemeShowcase
          isDark={isDark}
          onToggleDark={() => setIsDark((prev) => !prev)}
          accentTheme={accentTheme}
          onChangeAccent={setAccentTheme}
        />
        <FreeToolsSection />
        <SecuritySection />
        <HowItWorksSection />
        <FaqAndCta />
      </main>
    </div>
  );
};

export default App;
