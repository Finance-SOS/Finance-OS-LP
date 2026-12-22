import React from "react";
import {
  ShieldCheck,
  Lock,
  KeyRound,
  FileCheck2,
  DatabaseZap,
  CheckCircle2,
} from "lucide-react";
import {
  CountUp,
  GlyphWave,
  LineReveal,
  MaskSlide,
  Reveal,
  ScrollDepthPanel,
  WordReveal,
  useReveal,
} from "./MotionPrimitives";

const METRICS = [
  {
    kind: "count" as const,
    num: 40,
    suffix: "",
    label: "Controles de segurança",
    detail: "Proteção, LGPD & Operação",
  },
  {
    kind: "wave" as const,
    value: "AES-256",
    label: "Criptografia GCM",
    detail: "Proteção de dados sensíveis",
  },
  {
    kind: "wave" as const,
    value: "LGPD",
    label: "Conformidade total",
    detail: "Lei nº 13.709/2018",
  },
  {
    kind: "count" as const,
    num: 100,
    suffix: "%",
    label: "Controle dos dados",
    detail: "Portabilidade e exclusão",
  },
];

const PILLARS = [
  {
    icon: KeyRound,
    title: "Autenticação, Google Sign-In & Sessão",
    points: [
      "Login com Google em 1 clique (Google Identity Services) ou senha forte com hash bcryptjs",
      "Integração nativa com o Gerenciador de Senhas do Google (Android Credential Manager & Web)",
      "Aviso e desconexão automática por inatividade com contagem regressiva + encerramento remoto global",
      "Bloqueio atômico contra força bruta e recuperação segura por código OTP de 6 dígitos",
    ],
  },
  {
    icon: Lock,
    title: "Privacidade & Proteção de Dados",
    points: [
      "Isolamento estrito dos seus dados financeiros — só você acessa sua conta",
      "Assistente Financeiro 100% local no dispositivo, sem envio de mensagens para IA externa",
      "Criptografia AES-256-GCM para informações sensíveis de perfil e anotações",
      "Limpeza completa do cache local e do histórico do Assistente ao sair da sua conta",
    ],
  },
  {
    icon: FileCheck2,
    title: "Conformidade LGPD & Consent Mode V2",
    points: [
      "Páginas públicas transparentes de Sobre, Privacidade, Cookies, Termos, Guias e Calculadoras",
      "Central granular de cookies com Consent Mode V2 (opt-in estrito para análise e anúncios)",
      "Exportação completa de portabilidade dos seus dados em JSON a qualquer momento",
      "Exclusão definitiva da conta e de todas as 11 coleções financeiras em 1 clique",
    ],
  },
  {
    icon: DatabaseZap,
    title: "Confiabilidade & Qualidade Verificada",
    points: [
      "Reconexão automática, retry por domínio e recuperação inteligente contra oscilações de rede",
      "Anexos comprimidos com visualização segura via Blob URL e exportação protegida contra formula injection",
      "Logs estruturados sem exposição de dados pessoais identificáveis (PII)",
      "172 testes automatizados (Vitest), backup automatizado e CI semanal de segurança (0 vulnerabilidades)",
    ],
  },
];

export const SecuritySection: React.FC = () => {
  const { ref: pillarsRef, visible: pillarsVisible } = useReveal({
    threshold: 0.14,
  });

  return (
    <section id="seguranca" className="py-20 sm:py-28 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollDepthPanel className="velora-dark-feature p-7 sm:p-12 text-white relative overflow-hidden">
          {/* Subtle architectural vertical hairlines matching Caspian's dark security band */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 caspian-vertical-grid opacity-55"
          />

          <div className="relative z-10">
            {/* Header — Caspian scroll-scrubbed blur-to-sharp ghost-ink reveal ("Born in the EU. Secure by design.") */}
            <div className="max-w-3xl">
              <MaskSlide
                direction="up"
                delay={40}
                duration={620}
                className="inline-block"
              >
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/18 text-emerald-200 text-xs font-semibold uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Segurança &amp; Privacidade por Padrão
                </span>
              </MaskSlide>
              <h2 className="mt-4 text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1]">
                <WordReveal
                  blur
                  ghostOpacity={0.18}
                  segments={[
                    { text: "Seus dados financeiros protegidos em " },
                    {
                      text: "nível bancário",
                      className:
                        "font-editorial italic font-normal text-emerald-200",
                    },
                    { text: "." },
                  ]}
                />
              </h2>
              <Reveal variant="ghost-fade" delay={180} duration={760}>
                <p className="mt-4 text-sm sm:text-base text-white/78 leading-relaxed">
                  O Finance OS adota 40 controles de segurança e privacidade
                  alinhados à LGPD (Lei nº 13.709/2018), garantindo que suas
                  informações pertençam exclusivamente a você — com modo
                  privacidade em 1 clique para esconder valores na tela.
                </p>
              </Reveal>
            </div>

            {/* Metrics Strip — Caspian free-floating staircase GlyphWave ("3.2x") + rolling CountUp ("70%") */}
            <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3.5">
              {METRICS.map((m, idx) => (
                <Reveal
                  key={m.label}
                  variant="fade-up"
                  delay={100 + idx * 120}
                  className="velora-glass rounded-2xl p-4 sm:p-5 flex flex-col justify-between"
                >
                  <span className="text-2xl sm:text-3xl font-semibold font-mono-numbers text-emerald-300 min-h-9 flex items-end">
                    {m.kind === "wave" ? (
                      <GlyphWave
                        text={m.value}
                        delay={140 + idx * 110}
                        stagger={100}
                        duration={780}
                      />
                    ) : (
                      <CountUp
                        value={m.num}
                        delay={160 + idx * 110}
                        duration={1250}
                        format={(n) => `${Math.round(n)}${m.suffix}`}
                      />
                    )}
                  </span>
                  <div className="mt-2">
                    <span className="block text-sm font-semibold text-white">
                      {m.label}
                    </span>
                    <span className="block text-xs text-white/65 mt-0.5">
                      {m.detail}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* 4 Security Pillars — Caspian traceable vertical hairline + top-to-bottom checklist cascade */}
            <div
              ref={pillarsRef}
              className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {PILLARS.map((pillar, pillarIdx) => {
                const Icon = pillar.icon;
                return (
                  <Reveal
                    key={pillar.title}
                    variant="fade-up"
                    delay={120 + pillarIdx * 130}
                    className="relative rounded-2xl bg-white/6 border border-white/12 p-5 sm:p-6 hover:bg-white/9 transition-colors duration-300 overflow-hidden"
                  >
                    {/* Vertical left trace rule drawing top-to-bottom */}
                    <LineReveal
                      orientation="y"
                      delay={240 + pillarIdx * 120}
                      className="pointer-events-none absolute left-0 top-5 bottom-5 w-0.5"
                      lineClassName="bg-gradient-to-b from-emerald-300/75 via-teal-300/35 to-transparent"
                    />
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-xl bg-white/12 border border-white/18 flex items-center justify-center text-teal-200 shrink-0">
                        <Icon className="w-5 h-5" />
                      </span>
                      <h3 className="text-base sm:text-lg font-semibold text-white">
                        {pillar.title}
                      </h3>
                    </div>
                    <ul className="mt-4 space-y-2.5">
                      {pillar.points.map((pt, ptIdx) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-white/80"
                          style={{
                            opacity: pillarsVisible ? 1 : 0.12,
                            transform: pillarsVisible
                              ? "translate3d(0, 0, 0)"
                              : "translate3d(18px, 0, 0)",
                            transition: `opacity 620ms cubic-bezier(0.22, 1, 0.36, 1) ${220 + pillarIdx * 110 + ptIdx * 95}ms, transform 680ms cubic-bezier(0.16, 1, 0.3, 1) ${220 + pillarIdx * 110 + ptIdx * 95}ms`,
                          }}
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </ScrollDepthPanel>
      </div>
    </section>
  );
};
