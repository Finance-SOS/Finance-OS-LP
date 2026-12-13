import React from 'react';
import {
  ArrowUpRight,
  Bot,
  ShieldCheck,
  Smartphone,
  Sparkles,
  CheckCircle2,
  RefreshCw,
} from 'lucide-react';
import { InteractivePreview } from './InteractivePreview';
import { APP_URL, APP_DISPLAY_DOMAIN } from '../lib/themes';

export const Hero: React.FC = () => {
  return (
    <section className="relative velora-hero-backdrop pt-28 sm:pt-34 pb-16 sm:pb-24 overflow-hidden">
      {/* Subtle decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[920px] h-[420px] rounded-full bg-white/[0.04] blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Copy */}
        <div className="max-w-4xl mx-auto text-center">
          {/* Release Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full velora-glass text-white/95 text-xs font-medium mb-6 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="font-semibold tracking-tight">Finance OS v3.0</span>
            <span className="text-white/45">•</span>
            <span className="text-white/85">Ocean Teal Bento, Assistente Local &amp; App Android</span>
          </div>

          {/* Editorial Display Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-semibold text-white tracking-tight leading-[1.06]">
            Controle financeiro em{' '}
            <span className="font-editorial italic font-normal text-emerald-200/95 tracking-normal">
              clareza absoluta
            </span>
            , sem planilhas.
          </h1>

          <p className="mt-6 text-base sm:text-lg text-white/82 max-w-2xl mx-auto leading-relaxed">
            Organize faturas, receitas, parcelamentos, compras futuras e metas em um painel
            Bento Grid com vidro fosco, <strong className="text-white font-medium">Caixa ao vivo</strong>,{' '}
            <strong className="text-white font-medium">Assistente Financeiro 100% local</strong>,
            sincronização Desktop ↔ Mobile (PWA &amp; Android) e{' '}
            <strong className="text-white font-medium">40 controles de Segurança &amp; LGPD</strong>.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href={APP_URL}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#103640] hover:bg-emerald-50 font-semibold text-sm shadow-lg shadow-black/15 transition-all hover:-translate-y-0.5"
            >
              <span>Acessar o Finance OS</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href="#preview"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full velora-glass text-white hover:bg-white/22 font-semibold text-sm transition-all"
            >
              <Sparkles className="w-4 h-4 text-emerald-200" />
              <span>Testar Preview Interativo</span>
            </a>
          </div>

          <p className="mt-3.5 text-xs text-white/70">
            Acesse direto em{' '}
            <a
              href={APP_URL}
              target="_blank"
              rel="noreferrer"
              className="text-white font-medium underline underline-offset-4 hover:text-emerald-200 transition-colors"
            >
              {APP_DISPLAY_DOMAIN}
            </a>{' '}
            — no navegador, instalado como PWA ou no app Android nativo.
          </p>

          {/* Trust Micro-pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs text-white/82">
            <span className="inline-flex items-center gap-1.5">
              <Bot className="w-3.5 h-3.5 text-emerald-300" />
              Assistente 100% Local
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5 text-emerald-300" />
              Web, PWA &amp; App Android
            </span>
            <span className="inline-flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5 text-emerald-300" />
              Sync Desktop ↔ Mobile
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              AES-256-GCM &amp; LGPD
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
              Importação CSV &amp; OFX
            </span>
          </div>
        </div>

        {/* Live Interactive Finance OS App Preview */}
        <div id="preview" className="mt-12 sm:mt-16 scroll-mt-24">
          <InteractivePreview />
        </div>
      </div>
    </section>
  );
};
