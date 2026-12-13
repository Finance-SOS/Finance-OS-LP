import React from 'react';
import {
  Landmark,
  RefreshCw,
  Receipt,
  BellRing,
  ShoppingBag,
  PiggyBank,
  CalendarRange,
  WifiOff,
  Keyboard,
  FileSpreadsheet,
  Laptop,
  Smartphone,
  ArrowLeftRight,
  Bot,
  ShieldCheck,
  KeyRound,
  Sparkles,
} from 'lucide-react';

export const BentoFeatures: React.FC = () => {
  return (
    <section id="funcionalidades" className="py-20 sm:py-28 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-50 dark:bg-accent-500/15 border border-accent-200/80 dark:border-accent-500/30 text-accent-700 dark:text-accent-300 text-xs font-semibold uppercase tracking-wider">
            Ecossistema Finance OS v3.0
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-semibold text-slate-900 dark:text-white tracking-tight leading-[1.1]">
            Cada centavo no lugar certo,{' '}
            <span className="font-editorial italic font-normal text-accent-600 dark:text-accent-300">
              sem atrito
            </span>
            .
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Projetado para substituir planilhas frágeis por um painel rápido, confiável e
            sincronizado — do cafezinho avulso ao parcelamento de 240 meses.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-5">
          {/* Card 1: Caixa ao Vivo & Carryover (Large 7 cols) */}
          <div className="md:col-span-6 lg:col-span-7 velora-card p-6 sm:p-8 flex flex-col justify-between group hover:border-accent-300 dark:hover:border-accent-500/40 transition-colors">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="w-11 h-11 rounded-2xl bg-accent-50 dark:bg-accent-500/15 border border-accent-200/70 dark:border-accent-500/25 flex items-center justify-center text-accent-700 dark:text-accent-300">
                  <Landmark className="w-5 h-5" />
                </span>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold">
                  Regra estrita de vencimento
                </span>
              </div>
              <h3 className="mt-5 text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white">
                Caixa ao vivo + saldo acumulado automático
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Esqueça saldos inflados por receitas que ainda nem caíram na conta. O Finance OS
                contabiliza entradas apenas a partir da data de vencimento, soma automaticamente o{' '}
                <strong className="text-slate-900 dark:text-white font-medium">saldo acumulado</strong>{' '}
                dos meses anteriores e liquida receitas no dia exato em que vencem.
              </p>
            </div>

            {/* Mini visual breakdown */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-slate-100 dark:border-white/8">
              <div className="p-3 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-hairline)]">
                <span className="text-[11px] text-slate-500 dark:text-slate-400">Saldo anterior</span>
                <span className="block mt-1 text-base font-semibold font-mono-numbers text-slate-900 dark:text-white">
                  +R$ 1.650,00
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-hairline)]">
                <span className="text-[11px] text-slate-500 dark:text-slate-400">Receitas vencidas</span>
                <span className="block mt-1 text-base font-semibold font-mono-numbers text-emerald-600 dark:text-emerald-400">
                  +R$ 9.800,00
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-accent-600 text-white">
                <span className="text-[11px] text-white/75">Caixa Real Hoje</span>
                <span className="block mt-1 text-base font-semibold font-mono-numbers">
                  R$ 7.329,60
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Realtime Sync Desktop ↔ Mobile (Dark Feature 5 cols) */}
          <div className="md:col-span-6 lg:col-span-5 velora-dark-feature p-6 sm:p-8 text-white flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="w-11 h-11 rounded-2xl bg-white/12 border border-white/20 flex items-center justify-center text-emerald-300">
                  <RefreshCw className="w-5 h-5" />
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-medium text-teal-200">
                  Tempo real
                </span>
              </div>
              <h3 className="mt-5 text-xl sm:text-2xl font-semibold">
                Sincronização instantânea Desktop ↔ Mobile
              </h3>
              <p className="mt-2.5 text-sm text-white/78 leading-relaxed">
                Lançou uma despesa no celular? O painel no computador atualiza silenciosamente em
                segundos — sem precisar recarregar a página e sem risco de sobrescrever edições em
                andamento.
              </p>
            </div>

            {/* Visual device bridge */}
            <div className="mt-6 p-4 rounded-2xl bg-white/[0.07] border border-white/12 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-white/12 flex items-center justify-center">
                    <Laptop className="w-4 h-4 text-white" />
                  </span>
                  <div className="text-xs">
                    <span className="block font-semibold">Desktop</span>
                    <span className="text-[10.5px] text-white/60">Web / PWA</span>
                  </div>
                </div>

                <div className="flex flex-col items-center">
                  <ArrowLeftRight className="w-4 h-4 text-emerald-300" />
                  <span className="text-[9.5px] font-mono text-emerald-300/90 mt-0.5">Auto sync</span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="text-xs text-right">
                    <span className="block font-semibold">Mobile</span>
                    <span className="text-[10.5px] text-white/60">Android APK / PWA iOS</span>
                  </div>
                  <span className="w-8 h-8 rounded-xl bg-white/12 flex items-center justify-center">
                    <Smartphone className="w-4 h-4 text-white" />
                  </span>
                </div>
              </div>

              <div className="pt-2.5 border-t border-white/10 flex items-center gap-2 text-[11px] text-white/75">
                <WifiOff className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span>
                  Sem internet? A <strong className="text-white">Fila Offline</strong> guarda suas
                  edições e ressincroniza automaticamente ao reconectar ou voltar do segundo plano.
                </span>
              </div>
            </div>
          </div>

          {/* Card 2.5: Assistente Financeiro 100% Local (7 cols) */}
          <div className="md:col-span-6 lg:col-span-7 velora-card p-6 sm:p-8 flex flex-col justify-between hover:border-accent-300 dark:hover:border-accent-500/40 transition-colors">
            <div>
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <span className="w-11 h-11 rounded-2xl bg-sky-50 dark:bg-sky-500/15 border border-sky-200/70 dark:border-sky-500/25 flex items-center justify-center text-sky-600 dark:text-sky-300">
                  <Bot className="w-5 h-5" />
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  100% Local · Sem API externa
                </span>
              </div>
              <h3 className="mt-5 text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white">
                Assistente Financeiro por mensagem, direto no dispositivo
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Converse em português natural pelo botão flutuante ou via{' '}
                <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-white/10 text-xs font-mono">
                  Ctrl+K
                </code>
                . Consulte gastos, vencimentos, orçamentos e parcelamentos,{' '}
                <strong className="text-slate-900 dark:text-white font-medium">
                  lance despesas e receitas por texto
                </strong>{' '}
                com cartão de revisão, simule compras parceladas e receba dicas personalizadas —
                tudo offline no seu aparelho, com privacidade total.
              </p>
            </div>

            {/* Mini visual conversation snippet */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-5 border-t border-slate-100 dark:border-white/8">
              <div className="p-3.5 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-hairline)]">
                <span className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">
                  Você envia
                </span>
                <p className="mt-1 text-xs font-medium text-slate-800 dark:text-slate-100">
                  &ldquo;Gastei 45,90 no iFood no pix hoje&rdquo;
                </p>
                <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  Ou: &ldquo;Posso comprar celular de 2400 em 12x?&rdquo;
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-accent-50/80 dark:bg-accent-500/12 border border-accent-200/80 dark:border-accent-500/25">
                <div className="flex items-center justify-between text-[10.5px] font-semibold text-accent-700 dark:text-accent-300">
                  <span className="inline-flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Revisão pronta
                  </span>
                  <span className="font-mono-numbers">R$ 45,90</span>
                </div>
                <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-white">
                  iFood · Alimentação · Pix
                </p>
                <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
                  Alterne Pendente/Pago e salve em 1 toque.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2.6: App Android Nativo & Credential Manager (5 cols) */}
          <div className="md:col-span-6 lg:col-span-5 velora-card p-6 sm:p-8 flex flex-col justify-between hover:border-accent-300 dark:hover:border-accent-500/40 transition-colors">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="w-11 h-11 rounded-2xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200/70 dark:border-emerald-500/25 flex items-center justify-center text-emerald-600 dark:text-emerald-300">
                  <Smartphone className="w-5 h-5" />
                </span>
                <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/8 text-slate-700 dark:text-slate-200 text-[11px] font-semibold">
                  Capacitor 9 · Offline-First
                </span>
              </div>
              <h3 className="mt-5 text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white">
                App Android nativo &amp; login integrado
              </h3>
              <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Além da versão Web e PWA, o Finance OS conta com aplicativo Android embarcado para
                abertura instantânea: visual Edge-to-Edge, SplashScreen sem flash, gesto Voltar
                inteligente, feedback háptico e experiência limpa sem anúncios no app.
              </p>
            </div>

            <div className="mt-6 p-4 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-hairline)] space-y-2.5">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-accent-50 dark:bg-accent-500/15 text-accent-700 dark:text-accent-300 flex items-center justify-center shrink-0">
                  <KeyRound className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <span className="block text-xs font-semibold text-slate-900 dark:text-white">
                    Gerenciador de Senhas do Google
                  </span>
                  <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                    Android Credential Manager + sincronização Web ↔ App
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="px-2 py-0.5 rounded-full bg-white dark:bg-white/8 border border-slate-200/80 dark:border-white/10 text-[10.5px] font-medium text-slate-600 dark:text-slate-300">
                  Edge-to-Edge
                </span>
                <span className="px-2 py-0.5 rounded-full bg-white dark:bg-white/8 border border-slate-200/80 dark:border-white/10 text-[10.5px] font-medium text-slate-600 dark:text-slate-300">
                  Feedback Háptico
                </span>
                <span className="px-2 py-0.5 rounded-full bg-white dark:bg-white/8 border border-slate-200/80 dark:border-white/10 text-[10.5px] font-medium text-slate-600 dark:text-slate-300">
                  Zero anúncios no APK
                </span>
              </div>
            </div>
          </div>

          {/* Card 3: Faturas Inteligentes & CSV/OFX (4 cols) */}
          <div className="md:col-span-3 lg:col-span-4 velora-card p-6 flex flex-col justify-between hover:border-accent-300 dark:hover:border-accent-500/40 transition-colors">
            <div>
              <span className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-500/15 border border-orange-200/70 dark:border-orange-500/25 flex items-center justify-center text-orange-600 dark:text-orange-300">
                <Receipt className="w-5 h-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                Faturas até 240x &amp; Importação CSV/OFX
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Despesas à vista, fixas (semanal/mensal/anual) e parceladas com projeção automática.
                Importe extratos bancários com detecção de duplicadas e categorização inteligente
                por palavras-chave editáveis.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-1.5">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/6 text-[11px] font-medium text-slate-700 dark:text-slate-300">
                <FileSpreadsheet className="w-3 h-3" /> CSV &amp; OFX
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/6 text-[11px] font-medium text-slate-700 dark:text-slate-300">
                <Keyboard className="w-3 h-3" /> Ctrl+K &amp; N
              </span>
              <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/6 text-[11px] font-medium text-slate-700 dark:text-slate-300">
                Desfazer (Undo)
              </span>
            </div>
          </div>

          {/* Card 4: Alertas Proativos (4 cols) */}
          <div className="md:col-span-3 lg:col-span-4 velora-card p-6 flex flex-col justify-between hover:border-accent-300 dark:hover:border-accent-500/40 transition-colors">
            <div>
              <span className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-500/15 border border-amber-200/70 dark:border-amber-500/25 flex items-center justify-center text-amber-600 dark:text-amber-300">
                <BellRing className="w-5 h-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                Alertas Proativos &amp; Virada de Mês
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Central de notificações no cabeçalho e alertas inteligentes avisando faturas perto
                do vencimento (mesmo cruzando a virada do mês) e receitas vencendo hoje, com
                quitação rápida em um clique.
              </p>
            </div>
            <div className="mt-5 p-3 rounded-xl bg-amber-50/80 dark:bg-amber-500/10 border border-amber-200/70 dark:border-amber-400/20 text-xs text-amber-900 dark:text-amber-200 flex items-center justify-between">
              <span className="font-medium">Internet Fibra · vence amanhã</span>
              <span className="font-mono-numbers font-semibold">R$ 129,90</span>
            </div>
          </div>

          {/* Card 5: Mapa de Parcelamentos (4 cols) */}
          <div className="md:col-span-3 lg:col-span-4 velora-card p-6 flex flex-col justify-between hover:border-accent-300 dark:hover:border-accent-500/40 transition-colors">
            <div>
              <span className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-500/15 border border-violet-200/70 dark:border-violet-500/25 flex items-center justify-center text-violet-600 dark:text-violet-300">
                <CalendarRange className="w-5 h-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                Mapa de Parcelamentos &amp; Alívio Mensal
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Saiba exatamente até qual mês cada parcela vai com tooltips interativos e visualize
                nos próximos 6 ou 12 meses quando seu orçamento ganha fôlego.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between text-xs pt-3 border-t border-slate-100 dark:border-white/8">
              <span className="text-slate-500 dark:text-slate-400">Próximo alívio previsto</span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400 font-mono-numbers">
                +R$ 690,00/mês livres
              </span>
            </div>
          </div>

          {/* Card 6: Simulador de Compras Futuras (6 cols) */}
          <div className="md:col-span-3 lg:col-span-6 velora-card p-6 flex flex-col sm:flex-row items-start gap-5 hover:border-accent-300 dark:hover:border-accent-500/40 transition-colors">
            <span className="w-11 h-11 rounded-2xl bg-sky-50 dark:bg-sky-500/15 border border-sky-200/70 dark:border-sky-500/25 flex items-center justify-center text-sky-600 dark:text-sky-300 shrink-0">
              <ShoppingBag className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                Simulador de Compras Futuras
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Planeje grandes aquisições simulando parcelas nos próximos 6 ou 12 meses com alerta
                automático caso o comprometimento ultrapasse 85% da renda. Decidiu comprar? Converta
                em fatura real com 1 clique.
              </p>
            </div>
          </div>

          {/* Card 7: Metas de Economia (6 cols) */}
          <div className="md:col-span-6 lg:col-span-6 velora-card p-6 flex flex-col sm:flex-row items-start gap-5 hover:border-accent-300 dark:hover:border-accent-500/40 transition-colors">
            <span className="w-11 h-11 rounded-2xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200/70 dark:border-emerald-500/25 flex items-center justify-center text-emerald-600 dark:text-emerald-300 shrink-0">
              <PiggyBank className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                Metas de Economia Gamificadas
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Comece com 6 desafios prontos (52 Semanas, 100 Envelopes, Reserva R$ 5.000) ou crie
                tabelas sob medida de 2 a 365 depósitos com precisão em centavos e sorteio do
                próximo bloco.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
