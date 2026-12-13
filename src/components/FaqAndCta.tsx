import React, { useState } from 'react';
import { ChevronDown, ArrowUpRight, Wallet } from 'lucide-react';
import { APP_URL, APP_DISPLAY_DOMAIN } from '../lib/themes';

const FAQS = [
  {
    q: 'Preciso baixar ou instalar algum programa para usar o Finance OS?',
    a: 'Não é obrigatório! Basta acessar osfinance.com.br pelo navegador do computador ou celular. Se preferir experiência de aplicativo, você pode instalar como PWA (iOS, Android e desktop) ou usar o app Android nativo (Capacitor 9) com bundle embarcado offline-first, Edge-to-Edge, feedback háptico e integração ao Gerenciador de Senhas do Google.',
  },
  {
    q: 'O Assistente Financeiro envia meus dados para alguma IA externa?',
    a: 'Não! O Assistente Financeiro roda 100% localmente no seu navegador ou app (zero custo, sem API key e sem tráfego para terceiros). Ele entende português natural para consultar saldo, gastos, vencimentos, orçamentos e parcelamentos, lançar faturas/receitas com revisão, simular compras e dar dicas — e o histórico da conversa é limpo automaticamente ao sair da conta.',
  },
  {
    q: 'Como funciona a sincronização entre computador e celular?',
    a: 'Tudo sincroniza automaticamente em tempo real. Quando você lança uma fatura, receita ou marca uma meta no celular, o painel no computador atualiza silenciosamente em segundos — com retentativa automática por domínio e ressincronização imediata ao retornar do segundo plano.',
  },
  {
    q: 'Consigo usar o Finance OS mesmo quando estiver sem internet?',
    a: 'Sim. Tanto no PWA quanto no app Android nativo (com bundle embarcado offline-first), você pode criar, editar ou quitar lançamentos mesmo offline. A Fila Offline guarda tudo com segurança e sincroniza automaticamente assim que a conexão voltar.',
  },
  {
    q: 'Consigo importar extratos e faturas do meu banco?',
    a: 'Sim! Na aba Faturas você pode importar arquivos CSV e OFX do seu banco ou cartão, com detecção automática de lançamentos duplicados e categorização inteligente baseada em palavras-chave que você mesmo pode personalizar.',
  },
  {
    q: 'Como funciona o cálculo do Caixa ao vivo no cabeçalho?',
    a: 'Para refletir o dinheiro que você realmente tem disponível hoje, receitas futuras só entram no saldo a partir da data de vencimento, somadas automaticamente ao saldo acumulado dos meses anteriores. No dia em que uma receita vence, ela é liquidada automaticamente.',
  },
  {
    q: 'Meus dados financeiros ficam seguros e privados?',
    a: 'Sim. A plataforma implementa 40 controles de segurança e conformidade completa com a LGPD: criptografia AES-256-GCM para dados sensíveis, proteção atômica contra força bruta, login integrado ao Gerenciador de Senhas do Google (Credential Manager), Assistente 100% local, modo privacidade, exportação JSON e exclusão definitiva da conta quando desejar.',
  },
];

export const FaqAndCta: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <>
      {/* FAQ Section */}
      <section id="faq" className="py-20 sm:py-26 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-accent-50 dark:bg-accent-500/15 border border-accent-200/80 dark:border-accent-500/30 text-accent-700 dark:text-accent-300 text-xs font-semibold uppercase tracking-wider">
              Dúvidas Frequentes
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-semibold text-slate-900 dark:text-white tracking-tight">
              Tudo o que você precisa saber antes de começar
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className="velora-card overflow-hidden transition-colors"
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
                      className={`w-4.5 h-4.5 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-accent-600 dark:text-accent-300' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-white/8 pt-3.5">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Atmospheric CTA */}
      <section className="pb-20 sm:pb-26 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto rounded-[32px] velora-hero-backdrop p-8 sm:p-14 text-center text-white relative overflow-hidden shadow-2xl border border-white/20">
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full velora-glass text-xs font-semibold">
              Disponível agora em {APP_DISPLAY_DOMAIN}
            </span>
            <h2 className="mt-5 text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08]">
              Assuma o controle do seu dinheiro com{' '}
              <span className="font-editorial italic font-normal text-emerald-200">
                tranquilidade
              </span>
              .
            </h2>
            <p className="mt-4 text-sm sm:text-base text-white/82 leading-relaxed">
              Acesse direto do navegador, instale como PWA ou use no app Android nativo. Assistente
              Financeiro 100% local, sincronização automática entre dispositivos e 40 controles de
              segurança &amp; LGPD.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                href={APP_URL}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#103640] hover:bg-emerald-50 font-semibold text-sm shadow-lg transition-all hover:-translate-y-0.5"
              >
                <span>Acessar {APP_DISPLAY_DOMAIN}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#preview"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full velora-glass text-white hover:bg-white/22 font-semibold text-sm transition-colors"
              >
                Voltar ao Preview Interativo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border-hairline)] bg-[var(--surface-card)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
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
              <a href="#preview" className="hover:text-accent-600 dark:hover:text-accent-300">
                Preview
              </a>
              <a href="#funcionalidades" className="hover:text-accent-600 dark:hover:text-accent-300">
                Recursos
              </a>
              <a href="#seguranca" className="hover:text-accent-600 dark:hover:text-accent-300">
                Segurança &amp; LGPD
              </a>
              <a href="#como-funciona" className="hover:text-accent-600 dark:hover:text-accent-300">
                Como Funciona
              </a>
              <a
                href={APP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-accent-700 dark:text-accent-300 hover:underline"
              >
                {APP_DISPLAY_DOMAIN}
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="pt-5 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={`${APP_URL}sobre`}
                target="_blank"
                rel="noreferrer"
                className="hover:text-accent-600 dark:hover:text-accent-300 transition-colors"
              >
                Sobre
              </a>
              <a
                href={`${APP_URL}privacidade`}
                target="_blank"
                rel="noreferrer"
                className="hover:text-accent-600 dark:hover:text-accent-300 transition-colors"
              >
                Privacidade
              </a>
              <a
                href={`${APP_URL}cookies`}
                target="_blank"
                rel="noreferrer"
                className="hover:text-accent-600 dark:hover:text-accent-300 transition-colors"
              >
                Cookies
              </a>
              <a
                href={`${APP_URL}termos`}
                target="_blank"
                rel="noreferrer"
                className="hover:text-accent-600 dark:hover:text-accent-300 transition-colors"
              >
                Termos de Uso
              </a>
            </div>
            <p>© {new Date().getFullYear()} Finance OS · Todos os direitos reservados</p>
          </div>
        </div>
      </footer>
    </>
  );
};
