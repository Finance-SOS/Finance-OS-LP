import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Wallet,
  Receipt,
  TrendingUp,
  TrendingDown,
  CheckCircle2,
  AlertTriangle,
  Eye,
  EyeOff,
  Bell,
  Landmark,
  Search,
  Upload,
  PiggyBank,
  ShoppingBag,
  LayoutDashboard,
  Sparkles,
  Check,
  Clock,
  ArrowUpRight,
  RotateCcw,
  Bot,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { CountUp, StreamText, useReveal } from './MotionPrimitives';

type PreviewTab = 'dashboard' | 'faturas' | 'compras' | 'metas' | 'assistente';

interface DemoBotDraft {
  title: string;
  category: string;
  categoryColor: string;
  amount: number;
  paid: boolean;
  saved?: boolean;
}

interface DemoBotMessage {
  id: string;
  role: 'user' | 'bot';
  text: string;
  bullets?: string[];
  draft?: DemoBotDraft;
  simulation?: {
    total: number;
    installments: number;
    monthly: number;
    commitmentPct: number;
    safe: boolean;
  };
}

interface DemoInvoice {
  id: string;
  title: string;
  category: string;
  categoryColor: string;
  kind: 'Fixa' | 'Parcelada' | 'Avulsa';
  installment?: string;
  dueDate: string;
  amount: number;
  paid: boolean;
}

const INITIAL_INVOICES: DemoInvoice[] = [
  {
    id: '1',
    title: 'Aluguel + Condomínio',
    category: 'Moradia',
    categoryColor: '#8b5cf6',
    kind: 'Fixa',
    dueDate: 'Dia 05',
    amount: 2450.0,
    paid: true,
  },
  {
    id: '2',
    title: 'Supermercado Assaí',
    category: 'Alimentação',
    categoryColor: '#f97316',
    kind: 'Avulsa',
    dueDate: 'Dia 08',
    amount: 1185.4,
    paid: true,
  },
  {
    id: '3',
    title: 'Notebook MacBook Air',
    category: 'Tecnologia',
    categoryColor: '#38bdf8',
    kind: 'Parcelada',
    installment: '4/12',
    dueDate: 'Dia 12',
    amount: 690.0,
    paid: false,
  },
  {
    id: '4',
    title: 'Plano de Saúde Unimed',
    category: 'Saúde',
    categoryColor: '#10b981',
    kind: 'Fixa',
    dueDate: 'Dia 15',
    amount: 540.0,
    paid: false,
  },
  {
    id: '5',
    title: 'Combustível + Uber',
    category: 'Transporte',
    categoryColor: '#3b82f6',
    kind: 'Avulsa',
    dueDate: 'Dia 10',
    amount: 485.0,
    paid: true,
  },
  {
    id: '6',
    title: 'Streaming + Cinema',
    category: 'Lazer',
    categoryColor: '#ec4899',
    kind: 'Fixa',
    dueDate: 'Dia 18',
    amount: 310.0,
    paid: false,
  },
];

const CATEGORY_DATA = [
  { key: 'moradia', label: 'Moradia', amount: 2450, color: '#8b5cf6', pct: 95 },
  { key: 'alimentacao', label: 'Alimentação', amount: 1485, color: '#f97316', pct: 68 },
  { key: 'tecnologia', label: 'Tecnologia', amount: 890, color: '#38bdf8', pct: 48 },
  { key: 'saude', label: 'Saúde', amount: 640, color: '#10b981', pct: 38 },
  { key: 'transporte', label: 'Transporte', amount: 585, color: '#3b82f6', pct: 34 },
  { key: 'lazer', label: 'Lazer', amount: 420, color: '#ec4899', pct: 26 },
];

const SparkBars: React.FC<{
  heights: number[];
  accentClass?: string;
  visible?: boolean;
  baseDelay?: number;
}> = ({ heights, accentClass = 'bg-white/90', visible = true, baseDelay = 120 }) => (
  <div className="flex items-end gap-[3px] h-8 shrink-0 select-none" aria-hidden="true">
    {heights.map((h, i) => {
      const isHighlight = i >= heights.length - 3;
      return (
        <span
          key={i}
          className={`w-[3px] rounded-full origin-bottom ${
            isHighlight ? accentClass : 'bg-white/35'
          }`}
          style={{
            height: `${Math.max(18, Math.min(100, h))}%`,
            transform: visible ? 'scaleY(1)' : 'scaleY(0.08)',
            opacity: visible ? 1 : 0,
            transition: `transform 740ms cubic-bezier(0.16, 1, 0.3, 1) ${baseDelay + i * 38}ms, opacity 540ms cubic-bezier(0.22, 1, 0.36, 1) ${baseDelay + i * 38}ms`,
          }}
        />
      );
    })}
  </div>
);

const SegmentedArcGauge: React.FC<{
  percentage: number;
  label: string;
  sublabel: string;
  visible?: boolean;
}> = ({ percentage, label, sublabel, visible = true }) => {
  const segments = 24;
  const filledSegments = Math.round((Math.min(100, Math.max(0, percentage)) / 100) * segments);
  const cx = 110;
  const cy = 104;
  const rOuter = 82;
  const rInner = 64;

  return (
    <div className="relative flex flex-col items-center justify-center">
      <svg viewBox="0 0 220 120" className="w-full max-w-[220px] overflow-visible">
        {Array.from({ length: segments }).map((_, i) => {
          const startAngle = Math.PI + (i / segments) * Math.PI;
          const midAngle = startAngle + (0.5 / segments) * Math.PI;
          const x1 = cx + rInner * Math.cos(midAngle);
          const y1 = cy + rInner * Math.sin(midAngle);
          const x2 = cx + rOuter * Math.cos(midAngle);
          const y2 = cy + rOuter * Math.sin(midAngle);
          const isFilled = visible && i < filledSegments;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={isFilled ? 'var(--accent-500)' : 'currentColor'}
              className={isFilled ? '' : 'text-slate-200 dark:text-white/10'}
              strokeWidth="6"
              strokeLinecap="round"
              style={{
                opacity: visible ? 1 : 0.2,
                transition: `stroke 420ms cubic-bezier(0.16, 1, 0.3, 1) ${180 + i * 32}ms, opacity 520ms cubic-bezier(0.22, 1, 0.36, 1) ${180 + i * 24}ms`,
              }}
            />
          );
        })}
      </svg>
      <div className="absolute bottom-1 text-center">
        <span className="block text-2xl font-semibold font-mono-numbers text-slate-900 dark:text-white">
          <CountUp value={percentage} delay={140} duration={820} format={(n) => `${Math.round(n)}%`} />
        </span>
        <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
          {label}
        </span>
        <span className="block text-[10px] text-slate-400 dark:text-slate-500">
          {sublabel}
        </span>
      </div>
    </div>
  );
};

const formatBRL = (value: number, hidden: boolean) => {
  if (hidden) return 'R$ •••••';
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
};

const INITIAL_BOT_MESSAGES: DemoBotMessage[] = [
  {
    id: 'welcome',
    role: 'bot',
    text: 'Olá! Sou o Assistente Financeiro 100% local. Consulto seus dados reais do painel sem enviar nada para fora do dispositivo.',
    bullets: [
      'Consulte: "Resumo do mês" ou "Quais contas vencem em breve?"',
      'Lance por texto: "Gastei 45,90 no iFood hoje"',
      'Simule: "Posso comprar um celular de 2400 em 12x?"',
    ],
  },
];

export const InteractivePreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PreviewTab>('dashboard');
  const [privacyMode, setPrivacyMode] = useState(false);
  const [showAlerts, setShowAlerts] = useState(false);
  const [gaugeMode, setGaugeMode] = useState<'quitacao' | 'orcamento'>('quitacao');
  const [selectedCategory, setSelectedCategory] = useState<string>('moradia');
  const [invoices, setInvoices] = useState<DemoInvoice[]>(INITIAL_INVOICES);
  const [lastUndoId, setLastUndoId] = useState<string | null>(null);

  const alertsContainerRef = useRef<HTMLDivElement | null>(null);
  const botScrollRef = useRef<HTMLDivElement | null>(null);
  const { ref: previewRef, visible: previewVisible } = useReveal({
    threshold: 0.1,
    rootMargin: '0px 0px -14% 0px',
    rearmAbove: false,
  });

  // Future Purchase Simulator state
  const [simPrice, setSimPrice] = useState<number>(3600);
  const [simInstallments, setSimInstallments] = useState<number>(6);

  // Savings Goal interactive blocks (12 demo envelopes)
  const [checkedEnvelopes, setCheckedEnvelopes] = useState<number[]>([1, 2, 3, 4, 5, 7, 8]);

  // Local Financial Assistant interactive demo state
  const [botInput, setBotInput] = useState('');
  const [botMessages, setBotMessages] = useState<DemoBotMessage[]>(INITIAL_BOT_MESSAGES);

  useEffect(() => {
    if (!showAlerts) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowAlerts(false);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (
        alertsContainerRef.current &&
        !alertsContainerRef.current.contains(e.target as Node)
      ) {
        setShowAlerts(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [showAlerts]);

  useEffect(() => {
    if (activeTab !== 'assistente') return;
    const container = botScrollRef.current;
    if (container) {
      container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
    }
  }, [botMessages, activeTab]);

  const baseIncome = 9800;
  const carryover = 1650;
  const totalIncome = baseIncome + carryover;

  const { paidTotal, pendingTotal, paidCount, pendingCount, paidPct, cashBalance } = useMemo(() => {
    const paid = invoices.filter((i) => i.paid);
    const pending = invoices.filter((i) => !i.paid);
    const pTotal = paid.reduce((acc, i) => acc + i.amount, 0);
    const pendTotal = pending.reduce((acc, i) => acc + i.amount, 0);
    const pct = Math.round((paid.length / invoices.length) * 100);
    return {
      paidTotal: pTotal,
      pendingTotal: pendTotal,
      paidCount: paid.length,
      pendingCount: pending.length,
      paidPct: pct,
      cashBalance: totalIncome - pTotal,
    };
  }, [invoices, totalIncome]);

  const totalExpenses = paidTotal + pendingTotal;
  const savingsRate = Math.max(0, Math.round(((totalIncome - totalExpenses) / totalIncome) * 100));

  const toggleInvoicePaid = (id: string) => {
    setInvoices((prev) =>
      prev.map((inv) => (inv.id === id ? { ...inv, paid: !inv.paid } : inv))
    );
    setLastUndoId(id);
  };

  const handleUndo = () => {
    if (!lastUndoId) return;
    setInvoices((prev) =>
      prev.map((inv) => (inv.id === lastUndoId ? { ...inv, paid: !inv.paid } : inv))
    );
    setLastUndoId(null);
  };

  const toggleEnvelope = (num: number) => {
    setCheckedEnvelopes((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num]
    );
  };

  const handleBotPrompt = (rawPrompt: string) => {
    const prompt = rawPrompt.trim();
    if (!prompt) return;

    const lower = prompt.toLowerCase();
    const userMsg: DemoBotMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: prompt,
    };

    let reply: DemoBotMessage;

    const expenseMatch = prompt.match(/(?:gastei|paguei|comprei|lance|lançar)\s+(?:r\$\s*)?(\d+(?:[.,]\d{1,2})?)\s*(?:reais)?\s*(?:no|na|em|com|de)?\s*(.+)?/i);

    if (expenseMatch) {
      const parsedAmount = Number(expenseMatch[1].replace(',', '.'));
      const rawDesc = (expenseMatch[2] || 'Despesa rápida').replace(/\b(hoje|ontem|no pix|pix|no cartão|cartão)\b/gi, '').trim();
      const title = rawDesc
        ? rawDesc.charAt(0).toUpperCase() + rawDesc.slice(1)
        : 'iFood Delivery';
      const isFood = /ifood|mercado|almo[cç]o|jantar|caf[eé]|lanche|restaurante|padaria/i.test(lower);
      const isTransport = /uber|gasolina|combust|99|estacionamento/i.test(lower);
      const category = isFood ? 'Alimentação' : isTransport ? 'Transporte' : 'Lazer';
      const categoryColor = isFood ? '#f97316' : isTransport ? '#3b82f6' : '#ec4899';

      reply = {
        id: `b-${Date.now() + 1}`,
        role: 'bot',
        text: 'Preparei o lançamento abaixo. Revise os dados e clique em confirmar para atualizar seu Caixa ao vivo:',
        draft: {
          title,
          category,
          categoryColor,
          amount: Number.isFinite(parsedAmount) && parsedAmount > 0 ? parsedAmount : 45.9,
          paid: /pix|hoje|paguei/i.test(lower),
        },
      };
    } else if (/simular|posso comprar|parcel/i.test(lower)) {
      const nums = prompt.match(/\d+(?:[.,]\d+)?/g) || [];
      const total = nums[0] ? Number(nums[0].replace('.', '').replace(',', '.')) : 2400;
      const instMatch = prompt.match(/(\d+)\s*x/i);
      const installments = instMatch ? Math.max(1, Math.min(48, Number(instMatch[1]))) : 12;
      const safeTotal = Number.isFinite(total) && total > 0 ? total : 2400;
      const monthly = safeTotal / installments;
      const commitmentPct = Math.round(((totalExpenses + monthly) / totalIncome) * 100);

      reply = {
        id: `b-${Date.now() + 1}`,
        role: 'bot',
        text:
          commitmentPct <= 75
            ? 'Simulação concluída: essa compra cabe com folga no seu orçamento mensal!'
            : commitmentPct <= 85
            ? 'Atenção: a compra cabe, mas deixa sua margem mensal mais apertada.'
            : 'Alerta: essa compra ultrapassa 85% da renda comprometida. Vale aumentar as parcelas ou adiar.',
        simulation: {
          total: safeTotal,
          installments,
          monthly,
          commitmentPct,
          safe: commitmentPct <= 85,
        },
      };
    } else if (/vencer|pendente|aberto|contas/i.test(lower)) {
      const pendingList = invoices.filter((i) => !i.paid);
      reply = {
        id: `b-${Date.now() + 1}`,
        role: 'bot',
        text:
          pendingList.length === 0
            ? 'Parabéns! Todas as faturas deste período já estão quitadas.'
            : `Você tem ${pendingList.length} fatura(s) em aberto somando ${formatBRL(pendingTotal, privacyMode)}:`,
        bullets: pendingList.map(
          (item) => `${item.title} (${item.dueDate}) — ${formatBRL(item.amount, privacyMode)}`
        ),
      };
    } else if (/dica|econom/i.test(lower)) {
      reply = {
        id: `b-${Date.now() + 1}`,
        role: 'bot',
        text: `Sua taxa atual de poupança está em ${savingsRate}%. Algumas ações rápidas com base nos seus lançamentos:`,
        bullets: [
          `Moradia e Alimentação concentram a maior fatia do mês — definir um teto mensal ajuda a manter o ritmo.`,
          `Ao encerrar o parcelamento do Notebook, você libera ${formatBRL(690, privacyMode)}/mês direto para sua reserva.`,
          `Use a aba Metas para direcionar parte do Caixa livre (${formatBRL(totalIncome - totalExpenses, privacyMode)}) em blocos.`,
        ],
      };
    } else {
      reply = {
        id: `b-${Date.now() + 1}`,
        role: 'bot',
        text: `Aqui está o resumo ao vivo de Dezembro/2026 (processado 100% localmente):`,
        bullets: [
          `Caixa real hoje: ${formatBRL(cashBalance, privacyMode)}`,
          `Receitas + saldo anterior: ${formatBRL(totalIncome, privacyMode)}`,
          `Total em faturas: ${formatBRL(totalExpenses, privacyMode)} (${paidCount}/${invoices.length} quitadas)`,
          `Margem livre estimada: ${formatBRL(totalIncome - totalExpenses, privacyMode)} (${savingsRate}%)`,
        ],
      };
    }

    setBotMessages((prev) => [...prev.slice(-4), userMsg, reply]);
    setBotInput('');
  };

  const confirmBotDraft = (msgId: string) => {
    const target = botMessages.find((m) => m.id === msgId);
    if (!target?.draft || target.draft.saved) return;

    const draft = target.draft;
    const newInvoice: DemoInvoice = {
      id: `bot-${Date.now()}`,
      title: draft.title,
      category: draft.category,
      categoryColor: draft.categoryColor,
      kind: 'Avulsa',
      dueDate: 'Hoje',
      amount: draft.amount,
      paid: draft.paid,
    };

    setInvoices((prev) => [newInvoice, ...prev]);
    setLastUndoId(newInvoice.id);
    setBotMessages((prev) =>
      prev.map((m) =>
        m.id === msgId && m.draft
          ? { ...m, draft: { ...m.draft, saved: true } }
          : m
      )
    );
  };

  const toggleBotDraftPaid = (msgId: string) => {
    setBotMessages((prev) =>
      prev.map((m) =>
        m.id === msgId && m.draft && !m.draft.saved
          ? { ...m, draft: { ...m.draft, paid: !m.draft.paid } }
          : m
      )
    );
  };

  const monthlyInstallment = simPrice / simInstallments;
  const projectedCommitment = Math.round(((totalExpenses + monthlyInstallment) / totalIncome) * 100);
  const activeCat = CATEGORY_DATA.find((c) => c.key === selectedCategory) ?? CATEGORY_DATA[0];

  const envelopeAmounts = [150, 200, 250, 300, 350, 400, 450, 500, 550, 600, 650, 700];
  const savedGoalTotal = checkedEnvelopes.reduce((acc, idx) => acc + envelopeAmounts[idx - 1], 0);
  const targetGoalTotal = envelopeAmounts.reduce((a, b) => a + b, 0);
  const goalPct = Math.round((savedGoalTotal / targetGoalTotal) * 100);

  return (
    <div ref={previewRef} className="relative">
      {/* Interactive hint badge */}
      <div className="flex items-center justify-center mb-3">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/20 border border-white/15 text-[11px] font-medium text-white/85 backdrop-blur-md">
          <Sparkles className="w-3 h-3 text-emerald-300" />
          Preview interativo — teste o Painel, Faturas, Metas ou converse com o Assistente Local
        </span>
      </div>

      {/* App Shell Frame */}
      <div className="rounded-[28px] overflow-hidden border border-white/25 dark:border-white/12 shadow-[0_32px_90px_-24px_rgba(6,24,30,0.65)] bg-[var(--surface-canvas)]">
        {/* Atmospheric App Top Zone */}
        <div className="velora-hero-backdrop px-4 sm:px-6 pt-4 pb-6">
          {/* App Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Brand + Live Sync Dot */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-white text-[#13444d] flex items-center justify-center shadow-sm">
                  <Wallet className="w-4 h-4 stroke-[2.2]" />
                </span>
                <div className="leading-tight">
                  <span className="block text-xs font-semibold text-white">Finanças</span>
                  <span className="inline-flex items-center gap-1 text-[10px] text-emerald-200/90">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Sync ativo · Dez 2026
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Pill Navigation inside App */}
            <div
              role="tablist"
              aria-label="Abas do preview do Finance OS"
              className="flex items-center gap-1 p-1 rounded-full velora-glass overflow-x-auto no-scrollbar"
            >
              {(
                [
                  { id: 'dashboard', label: 'Painel', icon: LayoutDashboard },
                  { id: 'faturas', label: 'Faturas', icon: Receipt },
                  { id: 'compras', label: 'Compras', icon: ShoppingBag },
                  { id: 'metas', label: 'Metas', icon: PiggyBank },
                  { id: 'assistente', label: 'Assistente', icon: Bot },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer shrink-0 ${
                      active
                        ? 'bg-white text-[#113840] shadow-sm font-semibold'
                        : 'text-white/85 hover:text-white hover:bg-white/12'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Right App Controls: Caixa Pill, Privacy Eye, Alerts Bell */}
            <div ref={alertsContainerRef} className="flex items-center gap-2 relative">
              <div
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full velora-glass text-white text-xs"
                title="Saldo real acumulado até hoje (receitas vencidas − faturas pagas)"
              >
                <Landmark className="w-3.5 h-3.5 text-emerald-300" />
                <span className="text-white/70 hidden sm:inline">Caixa</span>
                <span className="font-mono-numbers font-semibold">
                  {privacyMode ? (
                    'R$ •••••'
                  ) : (
                    <CountUp
                      value={cashBalance}
                      delay={180}
                      duration={850}
                      format={(n) => formatBRL(n, false)}
                    />
                  )}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setPrivacyMode((p) => !p)}
                aria-label={privacyMode ? 'Mostrar valores' : 'Ocultar valores'}
                title="Modo Privacidade"
                className="w-8 h-8 rounded-full velora-glass text-white hover:bg-white/22 flex items-center justify-center transition-colors cursor-pointer"
              >
                {privacyMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </button>

              <button
                type="button"
                onClick={() => setShowAlerts((s) => !s)}
                aria-label="Abrir central de notificações"
                title="Central de Alertas"
                className="relative w-8 h-8 rounded-full velora-glass text-white hover:bg-white/22 flex items-center justify-center transition-colors cursor-pointer"
              >
                <Bell className="w-3.5 h-3.5" />
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-amber-400 text-[#132028] text-[9px] font-bold flex items-center justify-center">
                  2
                </span>
              </button>

              <span className="hidden xl:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full velora-glass text-[10.5px] font-mono text-white/80">
                <Search className="w-3 h-3" />
                Ctrl+K
              </span>

              {/* Alerts Popover */}
              {showAlerts && (
                <div className="absolute right-0 top-11 z-30 w-72 sm:w-80 rounded-2xl bg-white dark:bg-[#132128] border border-slate-200 dark:border-white/12 shadow-2xl p-3.5 text-left caspian-popover">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-white/8">
                    <span className="text-xs font-semibold text-slate-900 dark:text-white">
                      Central de Notificações
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowAlerts(false)}
                      className="text-[11px] text-accent-600 dark:text-accent-300 font-medium cursor-pointer"
                    >
                      Fechar
                    </button>
                  </div>
                  <div className="mt-2.5 space-y-2">
                    <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200/70 dark:border-emerald-400/20">
                      <p className="text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                        Salário liquidado automaticamente
                      </p>
                      <p className="text-[11px] text-emerald-700/90 dark:text-emerald-300/80 mt-0.5">
                        Receita vencendo hoje marcada como recebida no Caixa.
                      </p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200/70 dark:border-amber-400/20">
                      <p className="text-xs font-semibold text-amber-900 dark:text-amber-200">
                        Notebook 4/12 vence em 2 dias
                      </p>
                      <p className="text-[11px] text-amber-700/90 dark:text-amber-300/80 mt-0.5">
                        {formatBRL(690, privacyMode)} · Clique em Faturas para quitar em 1 toque.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 4 Frosted Glass KPI Strip (Always visible in Dashboard) */}
          {activeTab === 'dashboard' && (
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* KPI 1 */}
              <div
                className="velora-glass rounded-2xl p-4 text-white flex flex-col justify-between gap-2.5"
                style={{
                  opacity: previewVisible ? 1 : 0,
                  transform: previewVisible ? 'translate3d(0, 0, 0) scale(1)' : 'translate3d(0, 22px, 0) scale(0.97)',
                  transition: 'transform 760ms cubic-bezier(0.16, 1, 0.3, 1) 180ms, opacity 640ms cubic-bezier(0.22, 1, 0.36, 1) 180ms',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs text-white/85 font-medium">
                    <span className="w-7 h-7 rounded-lg bg-white/15 border border-white/20 flex items-center justify-center">
                      <Wallet className="w-3.5 h-3.5" />
                    </span>
                    Receitas + Saldo Ant.
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-400/20 border border-emerald-300/30 text-emerald-100 text-[10px] font-semibold font-mono-numbers">
                    <TrendingUp className="w-3 h-3" />
                    {savingsRate}% livre
                  </span>
                </div>
                <div className="flex items-end justify-between gap-2">
                  <div>
                    <p className="text-xl font-semibold font-mono-numbers">
                      {privacyMode ? 'R$ •••••' : <CountUp value={totalIncome} delay={220} format={(n) => formatBRL(n, false)} />}
                    </p>
                    <p className="text-[10.5px] text-white/70 font-mono-numbers mt-0.5">
                      Mês: {formatBRL(baseIncome, privacyMode)} · Ant: +{formatBRL(carryover, privacyMode)}
                    </p>
                  </div>
                  <SparkBars visible={previewVisible} baseDelay={200} heights={[38, 46, 52, 48, 62, 58, 74, 70, 84, 92, 96]} accentClass="bg-emerald-300" />
                </div>
              </div>

              {/* KPI 2 */}
              <div
                className="velora-glass rounded-2xl p-4 text-white flex flex-col justify-between gap-2.5"
                style={{
                  opacity: previewVisible ? 1 : 0,
                  transform: previewVisible ? 'translate3d(0, 0, 0) scale(1)' : 'translate3d(0, 22px, 0) scale(0.97)',
                  transition: 'transform 760ms cubic-bezier(0.16, 1, 0.3, 1) 360ms, opacity 640ms cubic-bezier(0.22, 1, 0.36, 1) 360ms',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs text-white/85 font-medium">
                    <span className="w-7 h-7 rounded-lg bg-white/15 border border-white/20 flex items-center justify-center">
                      <Receipt className="w-3.5 h-3.5" />
                    </span>
                    Total em Faturas
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-400/20 border border-emerald-300/30 text-emerald-100 text-[10px] font-semibold font-mono-numbers">
                    <TrendingDown className="w-3 h-3" />
                    -8% média
                  </span>
                </div>
                <div className="flex items-end justify-between gap-2">
                  <div>
                    <p className="text-xl font-semibold font-mono-numbers">
                      {privacyMode ? 'R$ •••••' : <CountUp value={totalExpenses} delay={280} format={(n) => formatBRL(n, false)} />}
                    </p>
                    <p className="text-[10.5px] text-white/70 mt-0.5">
                      {invoices.length} lançamentos no período
                    </p>
                  </div>
                  <SparkBars visible={previewVisible} baseDelay={270} heights={[82, 74, 68, 75, 62, 66, 58, 52, 56, 48, 44]} accentClass="bg-sky-200" />
                </div>
              </div>

              {/* KPI 3 */}
              <div
                className="velora-glass rounded-2xl p-4 text-white flex flex-col justify-between gap-2.5"
                style={{
                  opacity: previewVisible ? 1 : 0,
                  transform: previewVisible ? 'translate3d(0, 0, 0) scale(1)' : 'translate3d(0, 22px, 0) scale(0.97)',
                  transition: 'transform 760ms cubic-bezier(0.16, 1, 0.3, 1) 540ms, opacity 640ms cubic-bezier(0.22, 1, 0.36, 1) 540ms',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs text-white/85 font-medium">
                    <span className="w-7 h-7 rounded-lg bg-white/15 border border-white/20 flex items-center justify-center">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </span>
                    Faturas Quitadas
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-white/15 border border-white/25 text-white text-[10px] font-semibold font-mono-numbers">
                    {paidCount}/{invoices.length}
                  </span>
                </div>
                <div className="flex items-end justify-between gap-2">
                  <div>
                    <p className="text-xl font-semibold font-mono-numbers">
                      <CountUp value={paidPct} delay={340} format={(n) => `${Math.round(n)}%`} />
                    </p>
                    <p className="text-[10.5px] text-white/70 font-mono-numbers mt-0.5">
                      {formatBRL(paidTotal, privacyMode)} pagos
                    </p>
                  </div>
                  <SparkBars visible={previewVisible} baseDelay={340} heights={[25, 36, 42, 48, 55, 64, 70, 74, 80, 88, 92]} accentClass="bg-teal-200" />
                </div>
              </div>

              {/* KPI 4 */}
              <div
                className="velora-glass rounded-2xl p-4 text-white flex flex-col justify-between gap-2.5"
                style={{
                  opacity: previewVisible ? 1 : 0,
                  transform: previewVisible ? 'translate3d(0, 0, 0) scale(1)' : 'translate3d(0, 22px, 0) scale(0.97)',
                  transition: 'transform 760ms cubic-bezier(0.16, 1, 0.3, 1) 720ms, opacity 640ms cubic-bezier(0.22, 1, 0.36, 1) 720ms',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs text-white/85 font-medium">
                    <span className="w-7 h-7 rounded-lg bg-white/15 border border-white/20 flex items-center justify-center">
                      <AlertTriangle className="w-3.5 h-3.5" />
                    </span>
                    Em Aberto
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-amber-400/25 border border-amber-300/35 text-amber-100 text-[10px] font-semibold font-mono-numbers">
                    {pendingCount} pendentes
                  </span>
                </div>
                <div className="flex items-end justify-between gap-2">
                  <div>
                    <p className="text-xl font-semibold font-mono-numbers">
                      {privacyMode ? 'R$ •••••' : <CountUp value={pendingTotal} delay={400} format={(n) => formatBRL(n, false)} />}
                    </p>
                    <p className="text-[10.5px] text-white/70 mt-0.5">
                      0 atrasadas · tudo sob controle
                    </p>
                  </div>
                  <SparkBars visible={previewVisible} baseDelay={410} heights={[60, 52, 48, 44, 50, 38, 34, 30, 28, 25, 22]} accentClass="bg-amber-300" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Main Bento Canvas */}
        <div className="p-4 sm:p-6">
          <div key={activeTab} className="caspian-tab-panel">
          {/* TAB 1: DASHBOARD BENTO */}
          {activeTab === 'dashboard' && (
            <div className="space-y-4">
              {/* Upper 3-col Velora Bento */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                {/* 1. Despesas por Categoria */}
                <div className="lg:col-span-5 velora-card caspian-card-hover p-5 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                        Despesas por Categoria
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Clique na categoria para inspecionar o peso no mês
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#13313b] text-white text-[11px] font-mono-numbers font-medium shadow-sm">
                      {activeCat.label}: {formatBRL(activeCat.amount, privacyMode)}
                    </span>
                  </div>

                  {/* Interactive Stem/Dot Chart */}
                  <div className="mt-6 h-36 flex items-end justify-between gap-2 px-2">
                    {CATEGORY_DATA.map((cat, idx) => {
                      const isSelected = cat.key === selectedCategory;
                      return (
                        <button
                          key={cat.key}
                          type="button"
                          onClick={() => setSelectedCategory(cat.key)}
                          className="group flex-1 flex flex-col items-center gap-2 h-full justify-end cursor-pointer"
                        >
                          <div className="relative w-full flex flex-col items-center justify-end h-full">
                            <span
                              className={`w-3.5 h-3.5 rounded-full border-2 border-white dark:border-[#121e24] shadow-sm ${
                                isSelected ? 'scale-125' : 'group-hover:scale-115 opacity-80'
                              }`}
                              style={{
                                backgroundColor: cat.color,
                                opacity: previewVisible ? (isSelected ? 1 : 0.85) : 0,
                                transform: previewVisible
                                  ? isSelected
                                    ? 'scale(1.25)'
                                    : 'scale(1)'
                                  : 'scale(0.35)',
                                transition: `transform 460ms cubic-bezier(0.16, 1, 0.3, 1) ${520 + idx * 90}ms, opacity 420ms cubic-bezier(0.22, 1, 0.36, 1) ${520 + idx * 90}ms`,
                              }}
                            />
                            <span
                              className={`w-1.5 rounded-full mt-1 origin-bottom ${
                                isSelected ? 'opacity-100' : 'opacity-45 group-hover:opacity-75'
                              }`}
                              style={{
                                height: previewVisible ? `${cat.pct}%` : '4%',
                                backgroundColor: cat.color,
                                transition: `height 960ms cubic-bezier(0.16, 1, 0.3, 1) ${260 + idx * 90}ms, opacity 280ms ease`,
                              }}
                            />
                          </div>
                          <span
                            className={`text-[10px] truncate max-w-full transition-colors ${
                              isSelected
                                ? 'font-semibold text-slate-900 dark:text-white'
                                : 'text-slate-400 dark:text-slate-500'
                            }`}
                          >
                            {cat.label.slice(0, 6)}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Clickable Category Chips */}
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/8 flex flex-wrap gap-1.5">
                    {CATEGORY_DATA.slice(0, 4).map((cat) => (
                      <button
                        key={cat.key}
                        type="button"
                        onClick={() => setSelectedCategory(cat.key)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                          selectedCategory === cat.key
                            ? 'bg-accent-50 dark:bg-accent-500/15 text-accent-700 dark:text-accent-300 border border-accent-200 dark:border-accent-500/30'
                            : 'bg-slate-100 dark:bg-white/6 text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-white/10'
                        }`}
                      >
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: cat.color }}
                        />
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Execução & Orçamento (Segmented Radial Gauge) */}
                <div className="lg:col-span-4 velora-card caspian-card-hover p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                        Execução &amp; Orçamento
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Medidor radial segmentado
                      </p>
                    </div>
                    <div className="inline-flex p-0.5 rounded-full bg-slate-100 dark:bg-white/8 text-[10.5px] font-medium">
                      <button
                        type="button"
                        onClick={() => setGaugeMode('quitacao')}
                        className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                          gaugeMode === 'quitacao'
                            ? 'bg-white dark:bg-[#1b2d36] text-slate-900 dark:text-white shadow-xs'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        Quitação
                      </button>
                      <button
                        type="button"
                        onClick={() => setGaugeMode('orcamento')}
                        className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                          gaugeMode === 'orcamento'
                            ? 'bg-white dark:bg-[#1b2d36] text-slate-900 dark:text-white shadow-xs'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        Teto
                      </button>
                    </div>
                  </div>

                  <div className="my-2">
                    <SegmentedArcGauge
                      visible={previewVisible}
                      percentage={gaugeMode === 'quitacao' ? paidPct : 64}
                      label={gaugeMode === 'quitacao' ? 'faturas quitadas' : 'do teto mensal'}
                      sublabel={
                        gaugeMode === 'quitacao'
                          ? `${paidCount} de ${invoices.length} faturas`
                          : 'R$ 3.240 disponíveis'
                      }
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 dark:border-white/8 text-center">
                    <div>
                      <span className="block text-[10px] text-slate-400">Pago</span>
                      <span className="text-xs font-semibold font-mono-numbers text-emerald-600 dark:text-emerald-400">
                        {formatBRL(paidTotal, privacyMode)}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-400">Aberto</span>
                      <span className="text-xs font-semibold font-mono-numbers text-amber-600 dark:text-amber-400">
                        {formatBRL(pendingTotal, privacyMode)}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-400">Saldo</span>
                      <span className="text-xs font-semibold font-mono-numbers text-slate-900 dark:text-white">
                        {formatBRL(totalIncome - totalExpenses, privacyMode)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 3. Central de Atenção (Dark Spotlight Card) */}
                <div className="lg:col-span-3 velora-dark-feature p-5 text-white flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-teal-200/90">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        Central de Atenção
                      </span>
                      <span className="text-[10.5px] font-mono text-white/60">Ao vivo</span>
                    </div>

                    <p className="mt-3 text-2xl font-semibold font-mono-numbers">
                      {pendingCount === 0 ? '100% quitado' : `${pendingCount} a vencer`}
                    </p>
                    <p className="text-xs text-white/70 mt-1">
                      Comprometimento saudável da renda mensal.
                    </p>

                    {/* Progress bars */}
                    <div className="mt-5 space-y-3">
                      <div>
                        <div className="flex justify-between text-[11px] mb-1">
                          <span className="text-white/75">Comprometimento</span>
                          <span className="font-mono-numbers font-semibold">
                            {Math.round((totalExpenses / totalIncome) * 100)}%
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/12 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-teal-300 to-emerald-400"
                            style={{
                              width: previewVisible
                                ? `${Math.min(100, Math.round((totalExpenses / totalIncome) * 100))}%`
                                : '0%',
                              transition: 'width 1150ms cubic-bezier(0.16, 1, 0.3, 1) 360ms',
                            }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-[11px] mb-1">
                          <span className="text-white/75">Taxa de quitação</span>
                          <span className="font-mono-numbers font-semibold">{paidPct}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/12 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-violet-300 to-sky-300"
                            style={{
                              width: previewVisible ? `${paidPct}%` : '0%',
                              transition: 'width 1150ms cubic-bezier(0.16, 1, 0.3, 1) 520ms',
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveTab('faturas')}
                    className="mt-5 w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-white/14 hover:bg-white/22 border border-white/20 text-xs font-semibold text-white transition-colors cursor-pointer"
                  >
                    <span>Gerenciar faturas</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Lower Bento Strip: CashFlowHero + Installments Relief */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-7 velora-card p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                        Fluxo de Caixa do Período
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Receitas vencidas + saldo anterior (carryover automático)
                      </p>
                    </div>
                    <span className="text-base font-semibold font-mono-numbers text-emerald-600 dark:text-emerald-400">
                      +{formatBRL(totalIncome - totalExpenses, privacyMode)} livre
                    </span>
                  </div>

                  {/* Multi-segmented horizontal bar — Caspian clip-wipe left-to-right */}
                  <div
                    className="mt-4 h-3 rounded-full bg-slate-100 dark:bg-white/8 overflow-hidden flex gap-0.5 p-0.5"
                    style={{
                      clipPath: previewVisible ? 'inset(0 0% 0 0 round 9999px)' : 'inset(0 100% 0 0 round 9999px)',
                      transition: 'clip-path 1150ms cubic-bezier(0.16, 1, 0.3, 1) 340ms',
                    }}
                  >
                    <div
                      className="h-full rounded-l-full bg-accent-600 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      style={{ width: `${Math.round((paidTotal / totalIncome) * 100)}%` }}
                      title="Pago"
                    />
                    <div
                      className="h-full bg-amber-400 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      style={{ width: `${Math.round((pendingTotal / totalIncome) * 100)}%` }}
                      title="Pendente"
                    />
                    <div
                      className="h-full rounded-r-full bg-emerald-400 flex-1"
                      title="Livre"
                    />
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-4 text-[11px] text-slate-600 dark:text-slate-300">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-accent-600" />
                      Pago ({formatBRL(paidTotal, privacyMode)})
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                      Pendente ({formatBRL(pendingTotal, privacyMode)})
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                      Margem livre ({savingsRate}%)
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-5 velora-card p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                        Mapa de Parcelamentos
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Alívio mensal previsto nos próximos meses
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold font-mono-numbers">
                      -R$ 690 em Ago
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-6 gap-1.5 items-end h-14">
                    {[
                      { m: 'Dez', h: 92 },
                      { m: 'Jan', h: 86 },
                      { m: 'Fev', h: 72 },
                      { m: 'Mar', h: 64 },
                      { m: 'Abr', h: 48 },
                      { m: 'Mai', h: 36 },
                    ].map((item, idx) => (
                      <div key={item.m} className="flex flex-col items-center gap-1 h-full justify-end">
                        <div
                          className={`w-full rounded-t-md origin-bottom ${
                            idx === 0
                              ? 'bg-accent-600'
                              : idx >= 4
                              ? 'bg-emerald-400/80'
                              : 'bg-accent-400/60 dark:bg-accent-500/50'
                          }`}
                          style={{
                            height: `${item.h}%`,
                            transform: previewVisible ? 'scaleY(1)' : 'scaleY(0)',
                            transition: `transform 840ms cubic-bezier(0.16, 1, 0.3, 1) ${300 + idx * 95}ms`,
                          }}
                        />
                        <span className="text-[10px] text-slate-400">{item.m}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: FATURAS INTERATIVAS */}
          {activeTab === 'faturas' && (
            <div className="velora-card p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    Faturas &amp; Lançamentos Inteligentes
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Clique em qualquer status para quitar ou reabrir — o Caixa no cabeçalho atualiza ao vivo.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {lastUndoId && (
                    <button
                      type="button"
                      onClick={handleUndo}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Desfazer (Undo)
                    </button>
                  )}
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent-50 dark:bg-accent-500/15 text-accent-700 dark:text-accent-300 border border-accent-200 dark:border-accent-500/30 text-xs font-medium">
                    <Upload className="w-3.5 h-3.5" />
                    Importar CSV / OFX
                  </span>
                </div>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-white/8">
                {invoices.map((inv) => (
                  <div
                    key={inv.id}
                    className="py-3 flex flex-wrap items-center justify-between gap-3 hover:bg-slate-50/70 dark:hover:bg-white/[0.03] px-2 -mx-2 rounded-xl transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: inv.categoryColor }}
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-slate-900 dark:text-white truncate">
                            {inv.title}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/8 text-[10px] font-medium text-slate-600 dark:text-slate-300">
                            {inv.kind}
                            {inv.installment ? ` · ${inv.installment}` : ''}
                          </span>
                        </div>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {inv.category} • Vencimento {inv.dueDate}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 ml-auto">
                      <span className="text-sm font-semibold font-mono-numbers text-slate-900 dark:text-white">
                        {formatBRL(inv.amount, privacyMode)}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleInvoicePaid(inv.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                          inv.paid
                            ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-400/25'
                            : 'bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-400/25 hover:bg-emerald-50 hover:text-emerald-700'
                        }`}
                      >
                        {inv.paid ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            Paga
                          </>
                        ) : (
                          <>
                            <Clock className="w-3.5 h-3.5" />
                            Pendente
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: SIMULADOR DE COMPRAS FUTURAS */}
          {activeTab === 'compras' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 velora-card p-5 space-y-5">
                <div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    Simulador de Compras Futuras
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Teste o impacto no orçamento antes de comprar e converta em fatura real em 1 clique.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-medium mb-1.5">
                      <span className="text-slate-600 dark:text-slate-300">Valor da compra planejada</span>
                      <span className="font-mono-numbers font-semibold text-accent-700 dark:text-accent-300">
                        {formatBRL(simPrice, privacyMode)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={600}
                      max={18000}
                      step={200}
                      value={simPrice}
                      onChange={(e) => setSimPrice(Number(e.target.value))}
                      className="w-full accent-[var(--accent-600)] cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-medium mb-1.5">
                      <span className="text-slate-600 dark:text-slate-300">Parcelamento simulado</span>
                      <span className="font-mono-numbers font-semibold text-slate-900 dark:text-white">
                        {simInstallments}x de {formatBRL(monthlyInstallment, privacyMode)}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {[1, 3, 6, 10, 12, 18].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setSimInstallments(n)}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold font-mono-numbers transition-colors cursor-pointer ${
                            simInstallments === n
                              ? 'bg-accent-600 text-white'
                              : 'bg-slate-100 dark:bg-white/8 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/14'
                          }`}
                        >
                          {n}x
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 velora-dark-feature p-5 text-white flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-teal-200/90">
                    Projeção 6–12 meses
                  </span>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-3xl font-semibold font-mono-numbers">
                      {projectedCommitment}%
                    </span>
                    <span className="text-xs text-white/75">da renda comprometida</span>
                  </div>
                  <div className="mt-4 h-2.5 rounded-full bg-white/15 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        projectedCommitment > 85
                          ? 'bg-rose-400'
                          : projectedCommitment > 70
                          ? 'bg-amber-300'
                          : 'bg-emerald-400'
                      }`}
                      style={{ width: `${Math.min(100, projectedCommitment)}%` }}
                    />
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-white/80">
                    {projectedCommitment > 85
                      ? 'Alerta crítico (>85%): recomendamos aumentar o número de parcelas ou adiar a compra.'
                      : 'Orçamento seguro! Essa compra cabe na sua margem livre mensal sem apertar o Caixa.'}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/12 flex items-center justify-between text-xs">
                  <span className="text-white/70">Parcela mensal</span>
                  <span className="font-mono-numbers font-semibold text-emerald-300">
                    {formatBRL(monthlyInstallment, privacyMode)}/mês
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: METAS DE ECONOMIA */}
          {activeTab === 'metas' && (
            <div className="velora-card p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    Metas de Economia · Reserva R$ 5.100
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    6 desafios prontos (52 Semanas, 100 Envelopes, Reserva) — clique nos blocos para marcar depósitos.
                  </p>
                </div>
                <div className="text-right">
                  <span className="block text-sm font-semibold font-mono-numbers text-emerald-600 dark:text-emerald-400">
                    {formatBRL(savedGoalTotal, privacyMode)} / {formatBRL(targetGoalTotal, privacyMode)}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {goalPct}% concluído ({checkedEnvelopes.length}/12 blocos)
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
                {envelopeAmounts.map((val, idx) => {
                  const num = idx + 1;
                  const done = checkedEnvelopes.includes(num);
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => toggleEnvelope(num)}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                        done
                          ? 'bg-accent-600 text-white border-accent-500 shadow-sm'
                          : 'bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:border-accent-400'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`text-[10px] font-mono ${done ? 'text-white/75' : 'text-slate-400'}`}>
                          #{num}
                        </span>
                        {done && <Check className="w-3.5 h-3.5 text-emerald-200" />}
                      </div>
                      <span className="block mt-1 text-xs font-semibold font-mono-numbers">
                        {formatBRL(val, privacyMode)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 5: ASSISTENTE FINANCEIRO 100% LOCAL */}
          {activeTab === 'assistente' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-8 velora-card p-5 flex flex-col justify-between gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-white/8">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-xl bg-accent-600 text-white flex items-center justify-center shadow-xs">
                      <Bot className="w-4.5 h-4.5" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                        Assistente Financeiro Local
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Processado 100% no dispositivo · Zero API key · Privacidade total
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {botMessages.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setBotMessages(INITIAL_BOT_MESSAGES)}
                        title="Reiniciar conversa demo"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/8 hover:bg-slate-200/80 dark:hover:bg-white/14 text-slate-600 dark:text-slate-300 text-[11px] font-medium transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        Limpar
                      </button>
                    )}
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      100% Offline
                    </span>
                  </div>
                </div>

                {/* Chat Messages — Caspian frosted bubble stagger + streaming text */}
                <div ref={botScrollRef} className="space-y-3 max-h-72 overflow-y-auto pr-1">
                  {botMessages.map((msg, msgIdx) => (
                    <div
                      key={msg.id}
                      className={`flex caspian-chat-bubble ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      style={{ animationDelay: `${Math.min(msgIdx * 80, 240)}ms` }}
                    >
                      <div
                        className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                          msg.role === 'user'
                            ? 'bg-accent-600 text-white rounded-br-md'
                            : 'bg-[var(--surface-subtle)] border border-[var(--border-hairline)] text-slate-700 dark:text-slate-200 rounded-bl-md'
                        }`}
                      >
                        <p>
                          {msg.role === 'bot' ? (
                            <StreamText text={msg.text} wordDelayMs={24} initialDelayMs={80} />
                          ) : (
                            msg.text
                          )}
                        </p>

                        {msg.bullets && msg.bullets.length > 0 && (
                          <ul className="mt-2 space-y-1 text-[11.5px] text-slate-600 dark:text-slate-300">
                            {msg.bullets.map((b) => (
                              <li key={b} className="flex items-start gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent-500 mt-1.5 shrink-0" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {msg.draft && (
                          <div className="mt-2.5 p-3 rounded-xl bg-white dark:bg-[#132128] border border-slate-200 dark:border-white/12 space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2 min-w-0">
                                <span
                                  className="w-2.5 h-2.5 rounded-full shrink-0"
                                  style={{ backgroundColor: msg.draft.categoryColor }}
                                />
                                <span className="font-semibold text-slate-900 dark:text-white truncate">
                                  {msg.draft.title}
                                </span>
                              </div>
                              <span className="font-mono-numbers font-semibold text-slate-900 dark:text-white">
                                {formatBRL(msg.draft.amount, privacyMode)}
                              </span>
                            </div>
                            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                              <button
                                type="button"
                                disabled={msg.draft.saved}
                                onClick={() => toggleBotDraftPaid(msg.id)}
                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer disabled:cursor-default ${
                                  msg.draft.paid
                                    ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                    : 'bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300'
                                }`}
                              >
                                {msg.draft.paid ? (
                                  <>
                                    <Check className="w-3 h-3" /> Pago
                                  </>
                                ) : (
                                  <>
                                    <Clock className="w-3 h-3" /> Pendente
                                  </>
                                )}
                              </button>

                              {msg.draft.saved ? (
                                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  Lançado no painel!
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => confirmBotDraft(msg.id)}
                                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent-600 hover:bg-accent-700 text-white text-[11px] font-semibold cursor-pointer transition-colors"
                                >
                                  <Check className="w-3 h-3" />
                                  Confirmar lançamento
                                </button>
                              )}
                            </div>
                          </div>
                        )}

                        {msg.simulation && (
                          <div className="mt-2.5 p-3 rounded-xl bg-white dark:bg-[#132128] border border-slate-200 dark:border-white/12 flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                                {msg.simulation.installments}x de{' '}
                                {formatBRL(msg.simulation.monthly, privacyMode)}
                              </span>
                              <span className="text-xs font-semibold text-slate-900 dark:text-white">
                                Comprometimento projetado: {msg.simulation.commitmentPct}%
                              </span>
                            </div>
                            <span
                              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                                msg.simulation.safe
                                  ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                  : 'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300'
                              }`}
                            >
                              {msg.simulation.safe ? 'Orçamento saudável' : 'Acima de 85%'}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input bar */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleBotPrompt(botInput);
                  }}
                  className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-white/8"
                >
                  <input
                    type="text"
                    value={botInput}
                    onChange={(e) => setBotInput(e.target.value)}
                    placeholder='Ex.: "Gastei 45,90 no iFood hoje" ou "Resumo do mês"'
                    className="flex-1 px-3.5 py-2 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-accent-500"
                  />
                  <button
                    type="submit"
                    aria-label="Enviar mensagem ao assistente"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent-600 hover:bg-accent-700 text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Enviar</span>
                  </button>
                </form>
              </div>

              {/* Quick Prompts Side Panel */}
              <div className="lg:col-span-4 velora-dark-feature p-5 text-white flex flex-col justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-teal-200/90">
                    Comandos prontos para testar
                  </span>
                  <p className="mt-1.5 text-xs text-white/75 leading-relaxed">
                    Clique em um comando abaixo e veja o Assistente consultar ou lançar direto no
                    Caixa do preview:
                  </p>

                  <div className="mt-4 flex flex-col gap-2">
                    {[
                      { label: 'Resumo do mês', prompt: 'Resumo do mês' },
                      { label: 'Quais contas vencem em breve?', prompt: 'Quais contas vencem em breve?' },
                      { label: 'Lançar R$ 45,90 no iFood hoje', prompt: 'Gastei 45,90 no iFood hoje' },
                      { label: 'Simular celular de R$ 2.400 em 12x', prompt: 'Posso comprar um celular de 2400 em 12x?' },
                      { label: 'Dicas para economizar', prompt: 'Me dê dicas para economizar' },
                    ].map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => handleBotPrompt(item.prompt)}
                        className="w-full text-left px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/18 border border-white/15 text-xs font-medium text-white transition-colors cursor-pointer flex items-center justify-between gap-2"
                      >
                        <span className="truncate">{item.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-white/12 text-[11px] text-white/70">
                  Histórico guardado apenas na sessão local e apagado automaticamente ao sair da conta.
                </div>
              </div>
            </div>
          )}
          </div>
        </div>
      </div>
    </div>
  );
};
