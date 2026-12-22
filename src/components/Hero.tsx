import React from "react";
import {
  ArrowUpRight,
  Bot,
  ShieldCheck,
  Smartphone,
  Sparkles,
  CheckCircle2,
  RefreshCw,
  Calculator,
} from "lucide-react";
import { InteractivePreview } from "./InteractivePreview";
import { MaskSlide, Reveal, WordReveal, useReveal } from "./MotionPrimitives";
import { APP_URL, APP_DISPLAY_DOMAIN } from "../lib/themes";

const TRUST_ITEMS = [
  { icon: Bot, label: "Assistente 100% Local", waveOrder: 0 },
  { icon: Smartphone, label: "Web, PWA & APK Android", waveOrder: 2 },
  { icon: RefreshCw, label: "Sync Desktop ↔ Mobile", waveOrder: 1 },
  { icon: Calculator, label: "Calculadoras & Guias Grátis", waveOrder: 4 },
  { icon: ShieldCheck, label: "Login Google, AES-256 & LGPD", waveOrder: 3 },
  { icon: CheckCircle2, label: "Importação CSV & OFX", waveOrder: 5 },
];

export const Hero: React.FC = () => {
  const { visible: heroSettled } = useReveal({ immediate: true });

  return (
    <section className="relative velora-hero-backdrop pt-28 sm:pt-34 pb-16 sm:pb-24 overflow-hidden">
      {/* Atmospheric veil lift matching Caspian's 0:00.8 -> 0:01.8 countryside settle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-230 h-105 rounded-full bg-white/4 blur-3xl"
        style={{
          opacity: heroSettled ? 1 : 0.15,
          transform: heroSettled ? "scale(1)" : "scale(1.08)",
          transition:
            "opacity 1200ms cubic-bezier(0.22, 1, 0.36, 1), transform 1300ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Copy */}
        <div className="max-w-4xl mx-auto text-center">
          {/* Release Pill — crisp vertical mask clip-up */}
          <MaskSlide
            direction="up"
            delay={120}
            duration={660}
            immediate
            className="inline-block mb-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full velora-glass text-white/95 text-xs font-medium shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="font-semibold tracking-tight">
                Finance OS v3.0
              </span>
              <span className="text-white/45">•</span>
              <span className="text-white/85">
                Bento Grid, Login Google, Assistente Local &amp; APK Android
              </span>
            </div>
          </MaskSlide>

          {/* Editorial Display Headline — Caspian ghost-ink (0.14) -> solid white word-by-word sweep */}
          <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-semibold text-white tracking-tight leading-[1.06]">
            <WordReveal
              immediate
              scrollLinked={false}
              ghostOpacity={0.14}
              delay={180}
              stagger={155}
              duration={720}
              segments={[
                { text: "Controle financeiro em " },
                {
                  text: "clareza absoluta",
                  className:
                    "font-editorial italic font-normal text-emerald-200/95 tracking-normal",
                },
                { text: ", sem planilhas." },
              ]}
            />
          </h1>

          {/* Calm editorial fade-in subcopy */}
          <Reveal variant="fade" delay={520} duration={760} immediate>
            <p className="mt-6 text-base sm:text-lg text-white/82 max-w-2xl mx-auto leading-relaxed">
              Organize faturas, receitas, parcelamentos, compras futuras e metas
              em um painel Bento Grid com vidro fosco,{" "}
              <strong className="text-white font-medium">
                Caixa ao vivo ajustável
              </strong>
              ,{" "}
              <strong className="text-white font-medium">
                Assistente Financeiro 100% local
              </strong>
              , login com Google, calculadoras e guias gratuitos, sincronização
              Desktop ↔ Mobile (PWA &amp; Android) e{" "}
              <strong className="text-white font-medium">
                40 controles de Segurança &amp; LGPD
              </strong>
              .
            </p>
          </Reveal>

          {/* CTA Buttons — Caspian crisp vertical mask clip-up */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <MaskSlide
              direction="up"
              delay={680}
              duration={680}
              immediate
              className="w-full sm:w-auto"
            >
              <a
                href={APP_URL}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#103640] hover:bg-emerald-50 font-semibold text-sm shadow-lg shadow-black/15 caspian-cta"
              >
                <span>Acessar o Finance OS</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </MaskSlide>

            <MaskSlide
              direction="up"
              delay={800}
              duration={680}
              immediate
              className="w-full sm:w-auto"
            >
              <a
                href="#preview"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full velora-glass text-white hover:bg-white/22 font-semibold text-sm caspian-cta"
              >
                <Sparkles className="w-4 h-4 text-emerald-200" />
                <span>Testar Preview Interativo</span>
              </a>
            </MaskSlide>
          </div>

          <Reveal variant="fade" delay={880} duration={640} immediate>
            <p className="mt-3.5 text-xs text-white/70">
              Acesse direto em{" "}
              <a
                href={APP_URL}
                target="_blank"
                rel="noreferrer"
                className="text-white font-medium underline underline-offset-4 hover:text-emerald-200 transition-colors"
              >
                {APP_DISPLAY_DOMAIN}
              </a>{" "}
              — no navegador, instalado como PWA ou no app Android nativo.
            </p>
          </Reveal>

          {/* Trust Micro-pills — Caspian scattered diagonal opacity wave (logo wall feel) */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs text-white/82">
            {TRUST_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-1.5"
                  style={{
                    opacity: heroSettled ? 1 : 0,
                    transition: `opacity 680ms cubic-bezier(0.22, 1, 0.36, 1) ${960 + item.waveOrder * 115}ms`,
                  }}
                >
                  <Icon className="w-3.5 h-3.5 text-emerald-300" />
                  {item.label}
                </span>
              );
            })}
          </div>
        </div>

        {/* Live Interactive Finance OS App Preview — Caspian washed-out -> crisp Ken Burns settle */}
        <div
          id="preview"
          className="mt-12 sm:mt-16 scroll-mt-24 will-change-[transform,opacity]"
          style={{
            opacity: heroSettled ? 1 : 0.22,
            transform: heroSettled
              ? "translate3d(0, 0, 0) scale(1)"
              : "translate3d(0, 26px, 0) scale(1.045)",
            transition:
              "opacity 1100ms cubic-bezier(0.22, 1, 0.36, 1) 460ms, transform 1200ms cubic-bezier(0.16, 1, 0.3, 1) 460ms",
          }}
        >
          <InteractivePreview />
        </div>
      </div>
    </section>
  );
};
