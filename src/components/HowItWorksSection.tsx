import React from "react";
import {
  UserPlus,
  FileUp,
  Smartphone,
  ArrowUpRight,
  Bot,
  Calculator,
  StickyNote,
  FolderKanban,
  CreditCard,
  Search,
  Printer,
  Globe,
  KeyRound,
  Download,
  BadgeCheck,
  TrendingUp,
} from "lucide-react";
import {
  APP_URL,
  APP_DISPLAY_DOMAIN,
  ANDROID_APK_RELEASE_URL,
  STATUS_URL,
} from "../lib/themes";
import {
  LineReveal,
  MaskSlide,
  Reveal,
  ScrollDepthPanel,
  WordReveal,
  useReveal,
} from "./MotionPrimitives";

const STEPS = [
  {
    number: "01",
    icon: UserPlus,
    title: "Entre com Google em 1 clique ou crie sua conta",
    description:
      "Acesse osfinance.com.br com sua conta Google ou e-mail e senha forte — sem pedir senha do banco e já com categorias prontas (ou use as calculadoras e guias sem login).",
  },
  {
    number: "02",
    icon: FileUp,
    title: "Importe extratos, lance pelo Assistente ou ajuste o Caixa",
    description:
      'Traga faturas em CSV/OFX, organize Receitas em aba dedicada, antecipe parcelas com desconto ou mande uma mensagem ao Assistente Local (ex.: "Gastei 45,90 no iFood").',
  },
  {
    number: "03",
    icon: Smartphone,
    title: "Use no PWA ou baixe o APK Android assinado",
    description:
      "Instale como PWA no iOS/Desktop ou baixe o APK Android oficial nas GitHub Releases (R8, offline-first e Gerenciador de Senhas do Google) com sincronização em tempo real.",
  },
];

const EXTRAS = [
  { icon: Bot, label: "Assistente 100% Local", waveOrder: 0 },
  { icon: KeyRound, label: "Login Google & Senhas", waveOrder: 3 },
  { icon: Search, label: "Busca Global (Ctrl+K)", waveOrder: 1 },
  { icon: TrendingUp, label: "Aba dedicada de Receitas", waveOrder: 5 },
  { icon: BadgeCheck, label: "Quitação antecipada c/ desc.", waveOrder: 2 },
  { icon: Calculator, label: "Calculadora integrada", waveOrder: 6 },
  { icon: StickyNote, label: "Bloco de notas financeiras", waveOrder: 4 },
  { icon: FolderKanban, label: "Pastas & tetos por categoria", waveOrder: 7 },
  { icon: CreditCard, label: "Múltiplas contas e moedas", waveOrder: 8 },
  { icon: Printer, label: "Relatórios em PDF & CSV", waveOrder: 9 },
];

export const HowItWorksSection: React.FC = () => {
  const { ref: extrasRef, visible: extrasVisible } = useReveal({
    threshold: 0.16,
  });

  return (
    <section
      id="como-funciona"
      className="py-20 sm:py-28 bg-grid-pattern scroll-mt-20 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: 3 Steps (Caspian Platform Lifecycle sequential top-to-bottom illumination + rule draw) */}
          <div className="lg:col-span-7 space-y-6">
            <MaskSlide
              direction="up"
              delay={0}
              duration={620}
              className="inline-block"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-50 dark:bg-accent-500/15 border border-accent-200/80 dark:border-accent-500/30 text-accent-700 dark:text-accent-300 text-xs font-semibold uppercase tracking-wider">
                Simples do primeiro minuto
              </span>
            </MaskSlide>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 dark:text-white tracking-tight leading-[1.1]">
              <WordReveal
                ghostOpacity={0.16}
                segments={[
                  { text: "Comece a usar agora, " },
                  {
                    text: "em qualquer dispositivo",
                    className:
                      "font-editorial italic font-normal text-accent-600 dark:text-accent-300",
                  },
                  { text: "." },
                ]}
              />
            </h2>

            <Reveal variant="ghost-fade" delay={140} duration={720}>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                Use direto no navegador, instale como PWA ou rode o app Android
                nativo com abertura instantânea offline-first e experiência
                fluida em qualquer tela.
              </p>
            </Reveal>

            <div className="space-y-3.5 pt-2">
              {STEPS.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <Reveal
                    key={step.number}
                    variant="fade-up"
                    delay={100 + idx * 150}
                    className="relative velora-card caspian-card-hover p-5 flex items-start gap-4 hover:border-accent-300 dark:hover:border-accent-500/40 overflow-hidden"
                  >
                    <div className="flex flex-col items-center shrink-0">
                      <span className="w-11 h-11 rounded-2xl bg-accent-50 dark:bg-accent-500/15 border border-accent-200/70 dark:border-accent-500/25 text-accent-700 dark:text-accent-300 flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono font-semibold text-accent-600 dark:text-accent-300">
                          PASSO {step.number}
                        </span>
                      </div>
                      <h3 className="text-base font-semibold text-slate-900 dark:text-white mt-0.5">
                        {step.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                        {step.description}
                      </p>
                      <LineReveal
                        orientation="x"
                        origin="left"
                        delay={240 + idx * 150}
                        className="mt-3.5 h-px w-full"
                        lineClassName="bg-gradient-to-r from-accent-500/45 via-accent-300/25 to-transparent"
                      />
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Right: Live Access Card + Productivity Toolkit */}
          <div className="lg:col-span-5 space-y-5 lg:mt-14">
            {/* Access Portal Card — Caspian scroll-scrubbed blur-to-sharp panel */}
            <ScrollDepthPanel className="rounded-3xl overflow-hidden velora-hero-backdrop caspian-card-hover p-6 sm:p-7 text-white shadow-2xl border border-white/20">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full velora-glass text-xs font-medium">
                  <Globe className="w-3.5 h-3.5 text-emerald-300" />
                  {APP_DISPLAY_DOMAIN}
                </span>
                <a
                  href={STATUS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] text-emerald-200 hover:text-white font-medium transition-colors"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Online 24/7
                </a>
              </div>

              <h3 className="mt-5 text-2xl font-semibold tracking-tight">
                Seu painel financeiro pronto para uso
              </h3>
              <p className="mt-2 text-sm text-white/80 leading-relaxed">
                Acesse sua conta de qualquer navegador no trabalho, em casa ou
                direto do celular com barra inferior otimizada para o polegar.
              </p>

              {/* 3 Platform tiles — Caspian left-to-right ghost-to-crisp wave (SAP 3-column signature) */}
              <div className="mt-6 grid grid-cols-3 gap-2 text-center">
                <Reveal
                  variant="ghost-fade"
                  delay={140}
                  duration={720}
                  className="velora-glass rounded-2xl p-3"
                >
                  <span className="block text-lg font-semibold font-mono-numbers">
                    Desktop
                  </span>
                  <span className="text-[10.5px] text-white/70">
                    Web &amp; PWA
                  </span>
                </Reveal>
                <Reveal
                  variant="ghost-fade"
                  delay={300}
                  duration={720}
                  className="velora-glass rounded-2xl p-3"
                >
                  <span className="block text-lg font-semibold font-mono-numbers">
                    Mobile
                  </span>
                  <span className="text-[10.5px] text-white/70">
                    APK Android · PWA iOS
                  </span>
                </Reveal>
                <Reveal
                  variant="ghost-fade"
                  delay={460}
                  duration={720}
                  className="velora-glass rounded-2xl p-3"
                >
                  <span className="block text-lg font-semibold font-mono-numbers">
                    Offline
                  </span>
                  <span className="text-[10.5px] text-white/70">
                    Bundle &amp; Fila local
                  </span>
                </Reveal>
              </div>

              <MaskSlide
                direction="up"
                delay={360}
                duration={660}
                className="mt-6"
              >
                <div className="space-y-2.5">
                  <a
                    href={APP_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white text-[#103640] hover:bg-emerald-50 font-semibold text-sm shadow-lg caspian-cta"
                  >
                    <span>Abrir {APP_DISPLAY_DOMAIN}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href={ANDROID_APK_RELEASE_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full velora-glass text-white hover:bg-white/22 font-semibold text-xs caspian-cta"
                  >
                    <Download className="w-3.5 h-3.5 text-emerald-200" />
                    <span>Baixar APK Android (GitHub Release · SHA-256)</span>
                  </a>
                </div>
              </MaskSlide>
            </ScrollDepthPanel>

            {/* Extra Productivity Tools — Caspian scattered diagonal opacity wave */}
            <Reveal
              variant="fade-up"
              delay={180}
              className="velora-card p-5 sm:p-6"
            >
              <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3.5">
                Ferramentas extras já incluídas
              </span>
              <div
                ref={extrasRef}
                className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
              >
                {EXTRAS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-(--surface-subtle) border border-(--border-hairline) text-xs font-medium text-slate-700 dark:text-slate-200"
                      style={{
                        opacity: extrasVisible ? 1 : 0,
                        transition: `opacity 640ms cubic-bezier(0.22, 1, 0.36, 1) ${120 + item.waveOrder * 90}ms`,
                      }}
                    >
                      <Icon className="w-4 h-4 text-accent-600 dark:text-accent-300 shrink-0" />
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
