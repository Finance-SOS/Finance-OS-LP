import React, { useState } from "react";
import { ChevronDown, ArrowUpRight, Wallet } from "lucide-react";
import {
  APP_URL,
  APP_DISPLAY_DOMAIN,
  CALCULATORS_URL,
  GUIDES_URL,
  ANDROID_APK_RELEASE_URL,
  DOCS_URL,
  STATUS_URL,
} from "../lib/themes";
import {
  MaskSlide,
  Reveal,
  ScrollDepthPanel,
  ScrollRotate,
  WordReveal,
  useReveal,
} from "./MotionPrimitives";

const FAQS = [
  {
    q: "Preciso baixar ou instalar algum programa para usar o Finance OS?",
    a: "Não é obrigatório! Basta acessar osfinance.com.br pelo navegador do computador ou celular (entrando com Google em 1 clique ou com e-mail e senha). Se preferir experiência de aplicativo, instale como PWA (iOS, Android e desktop) ou baixe o APK Android assinado (Capacitor 9 + R8) direto nas GitHub Releases com bundle offline-first, Edge-to-Edge e feedback háptico.",
  },
  {
    q: "Posso usar as calculadoras financeiras e os guias sem criar conta?",
    a: "Sim! Em osfinance.com.br/calculadoras você simula Juros Compostos, Regra 50/30/20 e Reserva de Emergência gratuitamente direto no navegador, sem login. E em osfinance.com.br/guias você acessa 6 guias práticos sobre orçamento, reserva, faturas parceladas, gastos fixos, juros compostos e metas.",
  },
  {
    q: "O Assistente Financeiro envia meus dados para alguma IA externa?",
    a: "Não! O Assistente Financeiro roda 100% localmente no seu navegador ou app (zero custo, sem API key e sem tráfego para terceiros). Ele entende português natural para consultar saldo, gastos, vencimentos, orçamentos e parcelamentos, lançar faturas/receitas com revisão, simular compras e dar dicas — e o histórico da conversa é limpo automaticamente ao sair da conta.",
  },
  {
    q: "Como funciona a sincronização entre computador e celular?",
    a: "Tudo sincroniza automaticamente em tempo real. Quando você lança uma fatura, receita ou marca uma meta no celular, o painel no computador atualiza silenciosamente em segundos — com retentativa automática por domínio e ressincronização imediata ao retornar do segundo plano.",
  },
  {
    q: "Consigo usar o Finance OS mesmo quando estiver sem internet?",
    a: "Sim. Tanto no PWA quanto no app Android nativo (com bundle embarcado offline-first), você pode criar, editar ou quitar lançamentos mesmo offline. A Fila Offline guarda tudo com segurança e sincroniza automaticamente assim que a conexão voltar.",
  },
  {
    q: "Consigo importar extratos, quitar parcelas antecipadamente ou adiar vencidas?",
    a: "Sim! Na aba Faturas você importa arquivos CSV e OFX com detecção de duplicadas e categorização por palavras-chave editáveis, executa ações em lote, faz quitação antecipada de parcelamentos com cálculo automático de desconto à vista e pode ativar o adiamento automático de faturas vencidas (ao virar o mês ou após X dias de atraso, com etiqueta De Mês/Ano).",
  },
  {
    q: "Como funciona o cálculo e o ajuste do Caixa ao vivo no cabeçalho?",
    a: "No modo Automático, receitas futuras só entram no saldo a partir da data de vencimento, somadas ao saldo acumulado dos meses anteriores — e no dia do vencimento a receita é liquidada automaticamente. Se preferir, basta clicar na pílula Caixa no cabeçalho para ajustar o saldo manualmente ou aplicar um ajuste fino.",
  },
  {
    q: "Meus dados financeiros ficam seguros e privados?",
    a: "Sim. A plataforma implementa 40 controles de segurança e conformidade completa com a LGPD: Login com Google (Google Identity Services), criptografia AES-256-GCM para dados sensíveis, proteção atômica contra força bruta, aviso e desconexão automática por inatividade, Consent Mode V2 para cookies, Assistente 100% local, modo privacidade, exportação JSON e exclusão definitiva da conta em 1 clique.",
  },
];

const FOOTER_NAV_LINKS = [
  { href: "#preview", label: "Preview" },
  { href: "#funcionalidades", label: "Recursos" },
  { href: "#recursos-gratuitos", label: "Guias & Calculadoras" },
  { href: "#seguranca", label: "Segurança & LGPD" },
  { href: "#como-funciona", label: "Como Funciona" },
];

const FOOTER_LEGAL_LINKS = [
  { href: CALCULATORS_URL, label: "Calculadoras" },
  { href: GUIDES_URL, label: "Guias" },
  { href: DOCS_URL, label: "Central de Ajuda" },
  { href: ANDROID_APK_RELEASE_URL, label: "APK Android" },
  { href: STATUS_URL, label: "Status" },
  { href: `${APP_URL}sobre`, label: "Sobre" },
  { href: `${APP_URL}privacidade`, label: "Privacidade" },
  { href: `${APP_URL}cookies`, label: "Cookies" },
  { href: `${APP_URL}termos`, label: "Termos de Uso" },
];

export const FaqAndCta: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const { ref: footerRef, visible: footerVisible } = useReveal({
    threshold: 0.12,
    rootMargin: "0px 0px -8% 0px",
  });

  return (
    <>
      {/* FAQ Section */}
      <section id="faq" className="py-20 sm:py-26 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <MaskSlide
              direction="up"
              delay={0}
              duration={620}
              className="inline-block"
            >
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-accent-50 dark:bg-accent-500/15 border border-accent-200/80 dark:border-accent-500/30 text-accent-700 dark:text-accent-300 text-xs font-semibold uppercase tracking-wider">
                Dúvidas Frequentes
              </span>
            </MaskSlide>
            <h2 className="mt-4 text-3xl sm:text-4xl font-semibold text-slate-900 dark:text-white tracking-tight">
              <WordReveal
                ghostOpacity={0.16}
                segments={[
                  { text: "Tudo o que você precisa saber antes de começar" },
                ]}
              />
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <Reveal
                  key={item.q}
                  variant="fade-up"
                  delay={60 + idx * 95}
                  className="velora-card caspian-card-hover overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 sm:px-6 py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4.5 h-4.5 text-slate-400 shrink-0 transition-transform duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen
                          ? "rotate-180 text-accent-600 dark:text-accent-300"
                          : ""
                      }`}
                    />
                  </button>
                  <div
                    className="caspian-accordion"
                    data-open={isOpen ? "true" : "false"}
                  >
                    <div className="caspian-accordion-inner">
                      <div className="px-5 sm:px-6 pb-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-white/8 pt-3.5">
                        {item.a}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Atmospheric CTA — Caspian architectural grid + scroll-rotated translucent asterisk */}
      <section className="pb-20 sm:pb-26 px-4 sm:px-6 lg:px-8">
        <ScrollDepthPanel className="max-w-6xl mx-auto rounded-4xl velora-hero-backdrop p-8 sm:p-14 text-center text-white relative overflow-hidden shadow-2xl border border-white/20">
          {/* Subtle architectural vertical columns */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 caspian-vertical-grid opacity-70"
          />

          {/* Oversized translucent botanical asterisk: scroll-linked rotation + gentle ambient spin */}
          <ScrollRotate
            degrees={115}
            className="pointer-events-none absolute -top-20 -left-16 w-64 h-64 sm:w-80 sm:h-80"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 200 200"
              className="w-full h-full text-white/11 caspian-spin-slow"
              fill="currentColor"
            >
              <g transform="translate(100 100)">
                <rect x="-10" y="-84" width="20" height="168" rx="10" />
                <rect
                  x="-10"
                  y="-84"
                  width="20"
                  height="168"
                  rx="10"
                  transform="rotate(45)"
                />
                <rect
                  x="-10"
                  y="-84"
                  width="20"
                  height="168"
                  rx="10"
                  transform="rotate(90)"
                />
                <rect
                  x="-10"
                  y="-84"
                  width="20"
                  height="168"
                  rx="10"
                  transform="rotate(135)"
                />
              </g>
            </svg>
          </ScrollRotate>

          <div className="relative z-10 max-w-2xl mx-auto">
            <MaskSlide
              direction="up"
              delay={40}
              duration={620}
              className="inline-block"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full velora-glass text-xs font-semibold">
                Disponível agora em {APP_DISPLAY_DOMAIN}
              </span>
            </MaskSlide>
            <h2 className="mt-5 text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08]">
              <WordReveal
                ghostOpacity={0.18}
                segments={[
                  { text: "Assuma o controle do seu dinheiro com " },
                  {
                    text: "tranquilidade",
                    className:
                      "font-editorial italic font-normal text-emerald-200",
                  },
                  { text: "." },
                ]}
              />
            </h2>
            <Reveal variant="ghost-fade" delay={180} duration={720}>
              <p className="mt-4 text-sm sm:text-base text-white/82 leading-relaxed">
                Entre com Google em 1 clique no navegador, instale como PWA ou
                baixe o APK Android assinado. Assistente Financeiro 100% local,
                calculadoras e guias gratuitos, sincronização automática e 40
                controles de segurança &amp; LGPD.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <MaskSlide
                direction="up"
                delay={240}
                duration={660}
                className="w-full sm:w-auto"
              >
                <a
                  href={APP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#103640] hover:bg-emerald-50 font-semibold text-sm shadow-lg caspian-cta"
                >
                  <span>Acessar {APP_DISPLAY_DOMAIN}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </MaskSlide>
              <MaskSlide
                direction="up"
                delay={360}
                duration={660}
                className="w-full sm:w-auto"
              >
                <a
                  href="#preview"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full velora-glass text-white hover:bg-white/22 font-semibold text-sm caspian-cta"
                >
                  Voltar ao Preview Interativo
                </a>
              </MaskSlide>
            </div>
          </div>
        </ScrollDepthPanel>
      </section>

      {/* Footer — Caspian ghost-to-crisp cascading link reveal */}
      <footer
        ref={footerRef}
        className="border-t border-(--border-hairline) bg-(--surface-card)"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div
              className="flex items-center gap-3"
              style={{
                opacity: footerVisible ? 1 : 0.14,
                transition: "opacity 680ms cubic-bezier(0.22, 1, 0.36, 1) 40ms",
              }}
            >
              <span className="w-9 h-9 rounded-full bg-accent-700 text-white flex items-center justify-center shadow-sm">
                <Wallet className="w-4.5 h-4.5" />
              </span>
              <div>
                <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                  Finanças · Finance OS v3.0
                </span>
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  Controle financeiro pessoal em Bento Grid Ocean Teal
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-slate-600 dark:text-slate-300">
              {FOOTER_NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-accent-600 dark:hover:text-accent-300 transition-colors"
                  style={{
                    opacity: footerVisible ? 1 : 0.12,
                    transition: `opacity 640ms cubic-bezier(0.22, 1, 0.36, 1) ${120 + idx * 105}ms, color 200ms ease`,
                  }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={APP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-accent-700 dark:text-accent-300 hover:underline"
                style={{
                  opacity: footerVisible ? 1 : 0.12,
                  transition: `opacity 640ms cubic-bezier(0.22, 1, 0.36, 1) ${120 + FOOTER_NAV_LINKS.length * 105}ms`,
                }}
              >
                {APP_DISPLAY_DOMAIN}
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="pt-5 border-t border-(--border-hairline) flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex flex-wrap items-center justify-center gap-4">
              {FOOTER_LEGAL_LINKS.map((link, idx) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-accent-600 dark:hover:text-accent-300 transition-colors"
                  style={{
                    opacity: footerVisible ? 1 : 0.12,
                    transition: `opacity 640ms cubic-bezier(0.22, 1, 0.36, 1) ${260 + idx * 105}ms, color 200ms ease`,
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <p
              style={{
                opacity: footerVisible ? 1 : 0.14,
                transition:
                  "opacity 680ms cubic-bezier(0.22, 1, 0.36, 1) 520ms",
              }}
            >
              © {new Date().getFullYear()} Finance OS · Todos os direitos
              reservados
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};
