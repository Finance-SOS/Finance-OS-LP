import React from "react";
import {
  Calculator,
  BookOpen,
  TrendingUp,
  PieChart,
  Shield,
  ArrowUpRight,
  Clock,
  Sparkles,
} from "lucide-react";
import { CALCULATORS_URL, GUIDES_URL } from "../lib/themes";
import {
  MaskSlide,
  Reveal,
  ScrollDepthPanel,
  ScrollHorizontalCard,
  WordReveal,
} from "./MotionPrimitives";

const FREE_CALCULATORS = [
  {
    icon: TrendingUp,
    title: "Juros Compostos",
    tag: "Patrimônio",
    description:
      "Simule valor inicial, aporte mensal, taxa anual equivalente e prazo em anos para enxergar quanto vem dos aportes e quanto nasce dos juros.",
    accent:
      "text-emerald-600 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-500/15 border-emerald-200/70 dark:border-emerald-500/25",
  },
  {
    icon: PieChart,
    title: "Regra 50/30/20",
    tag: "Orçamento",
    description:
      "Divida sua renda líquida entre necessidades essenciais, estilo de vida e metas com proporções ajustáveis à sua realidade.",
    accent:
      "text-sky-600 dark:text-sky-300 bg-sky-50 dark:bg-sky-500/15 border-sky-200/70 dark:border-sky-500/25",
  },
  {
    icon: Shield,
    title: "Reserva de Emergência",
    tag: "Segurança",
    description:
      "Calcule o alvo ideal (4, 6 ou 10 meses) conforme seu perfil (Estável, CLT ou Autônomo) e descubra em quantos meses você chega lá.",
    accent:
      "text-violet-600 dark:text-violet-300 bg-violet-50 dark:bg-violet-500/15 border-violet-200/70 dark:border-violet-500/25",
  },
];

const PRACTICAL_GUIDES = [
  {
    slug: "metodo-50-30-20",
    category: "Orçamento",
    title: "Método 50/30/20 na prática: divida sua renda sem complicação",
    minutes: 5,
  },
  {
    slug: "reserva-de-emergencia",
    category: "Reserva",
    title: "Reserva de emergência: quanto guardar, onde deixar e como começar",
    minutes: 6,
  },
  {
    slug: "organizar-faturas-parceladas",
    category: "Cartão & Faturas",
    title: "Faturas parceladas e cartão: como evitar o efeito bola de neve",
    minutes: 5,
  },
  {
    slug: "gastos-fixos-vs-variaveis",
    category: "Orçamento",
    title: "Gastos fixos vs. variáveis: encontre vazamentos no orçamento",
    minutes: 4,
  },
  {
    slug: "juros-compostos-na-pratica",
    category: "Investimentos",
    title:
      "Juros compostos explicados: por que o tempo vale mais que aportes altos",
    minutes: 5,
  },
  {
    slug: "metas-financeiras-realistas",
    category: "Metas",
    title: "Como definir metas financeiras que você realmente cumpre no ano",
    minutes: 4,
  },
];

export const FreeToolsSection: React.FC = () => {
  return (
    <section
      id="recursos-gratuitos"
      className="py-20 sm:py-26 scroll-mt-20 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <MaskSlide
              direction="up"
              delay={0}
              duration={620}
              className="inline-block"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-50 dark:bg-accent-500/15 border border-accent-200/80 dark:border-accent-500/30 text-accent-700 dark:text-accent-300 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                Acesso Livre · Sem Login
              </span>
            </MaskSlide>
            <h2 className="mt-4 text-3xl sm:text-5xl font-semibold text-slate-900 dark:text-white tracking-tight leading-[1.1]">
              <WordReveal
                ghostOpacity={0.16}
                segments={[
                  { text: "Calculadoras e guias práticos " },
                  {
                    text: "abertos a todos",
                    className:
                      "font-editorial italic font-normal text-accent-600 dark:text-accent-300",
                  },
                  { text: "." },
                ]}
              />
            </h2>
            <Reveal variant="ghost-fade" delay={140} duration={720}>
              <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                Antes mesmo de criar sua conta, o Finance OS oferece
                calculadoras interativas e guias objetivos em português para
                planejar orçamento, reserva, parcelamentos e patrimônio direto
                no navegador.
              </p>
            </Reveal>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <MaskSlide direction="up" delay={160} duration={640}>
              <a
                href={CALCULATORS_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent-600 hover:bg-accent-700 text-white text-xs font-semibold shadow-sm caspian-cta"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>Abrir Calculadoras</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </MaskSlide>
            <MaskSlide direction="up" delay={240} duration={640}>
              <a
                href={GUIDES_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full velora-card text-slate-800 dark:text-white hover:border-accent-300 dark:hover:border-accent-500/40 text-xs font-semibold caspian-cta"
              >
                <BookOpen className="w-3.5 h-3.5 text-accent-600 dark:text-accent-300" />
                <span>Ler os 6 Guias</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-75" />
              </a>
            </MaskSlide>
          </div>
        </div>

        {/* 3 Free Interactive Calculators — Caspian horizontal glide */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {FREE_CALCULATORS.map((calc, idx) => {
            const Icon = calc.icon;
            return (
              <ScrollHorizontalCard
                key={calc.title}
                index={idx}
                className="velora-card caspian-card-hover p-6 flex flex-col justify-between hover:border-accent-300 dark:hover:border-accent-500/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center ${calc.accent}`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-white/8 text-[10.5px] font-semibold text-slate-600 dark:text-slate-300">
                      {calc.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                    {calc.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {calc.description}
                  </p>
                </div>

                <a
                  href={CALCULATORS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 pt-3.5 border-t border-slate-100 dark:border-white/8 inline-flex items-center justify-between text-xs font-semibold text-accent-700 dark:text-accent-300 hover:underline"
                >
                  <span>Simular gratuitamente</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </ScrollHorizontalCard>
            );
          })}
        </div>

        {/* 6 Practical Financial Guides Strip */}
        <ScrollDepthPanel className="mt-6 velora-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-100 dark:border-white/8">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-2xl bg-accent-50 dark:bg-accent-500/15 border border-accent-200/70 dark:border-accent-500/25 flex items-center justify-center text-accent-700 dark:text-accent-300">
                <BookOpen className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white">
                  6 Guias Práticos de Finanças Pessoais
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Leitura rápida, exemplos reais em reais e resumos acionáveis —
                  direto em osfinance.com.br/guias
                </p>
              </div>
            </div>
            <a
              href={GUIDES_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-700 dark:text-accent-300 hover:underline"
            >
              <span>Ver biblioteca completa</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {PRACTICAL_GUIDES.map((guide, idx) => (
              <Reveal key={guide.slug} variant="fade-up" delay={60 + idx * 75}>
                <a
                  href={`${GUIDES_URL}/${guide.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="group h-full flex flex-col justify-between gap-3 p-4 rounded-2xl bg-(--surface-subtle) border border-(--border-hairline) hover:border-accent-300 dark:hover:border-accent-500/40 caspian-card-hover"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[10.5px]">
                      <span className="px-2 py-0.5 rounded-full bg-accent-50 dark:bg-accent-500/15 text-accent-700 dark:text-accent-300 font-semibold">
                        {guide.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-400 font-mono">
                        <Clock className="w-3 h-3" />
                        {guide.minutes} min
                      </span>
                    </div>
                    <h4 className="mt-2.5 text-sm font-semibold text-slate-900 dark:text-white group-hover:text-accent-700 dark:group-hover:text-accent-300 transition-colors leading-snug">
                      {guide.title}
                    </h4>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400 group-hover:text-accent-600 dark:group-hover:text-accent-300 transition-colors">
                    <span>Ler guia</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </ScrollDepthPanel>
      </div>
    </section>
  );
};
