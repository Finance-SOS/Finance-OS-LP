import React, { useState } from 'react';
import { Palette, Sun, Moon, Check, Sparkles, UserCheck } from 'lucide-react';
import { ACCENT_PRESETS, type AccentThemeId } from '../lib/themes';

interface ThemeShowcaseProps {
  isDark: boolean;
  onToggleDark: () => void;
  accentTheme: AccentThemeId;
  onChangeAccent: (accent: AccentThemeId) => void;
}

const AVATARS = [
  { id: 'ocean', label: 'Ocean', from: '#0f4c5c', to: '#2ec4b6', initials: 'OC' },
  { id: 'financas', label: 'Finanças', from: '#156773', to: '#10b981', initials: 'FN' },
  { id: 'executivo', label: 'Executivo', from: '#1e293b', to: '#475569', initials: 'EX' },
  { id: 'vip', label: 'VIP Gold', from: '#78350f', to: '#f59e0b', initials: 'VP' },
  { id: 'criativo', label: 'Criativo', from: '#7c2d12', to: '#f43f5e', initials: 'CR' },
  { id: 'tech', label: 'Tech', from: '#1e1b4b', to: '#38bdf8', initials: 'TC' },
  { id: 'noite', label: 'Noite', from: '#0f172a', to: '#6366f1', initials: 'NT' },
  { id: 'minimal', label: 'Minimal', from: '#334155', to: '#94a3b8', initials: 'MN' },
];

export const ThemeShowcase: React.FC<ThemeShowcaseProps> = ({
  isDark,
  onToggleDark,
  accentTheme,
  onChangeAccent,
}) => {
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0]);

  return (
    <section id="personalizacao" className="py-20 sm:py-26 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Live Theme Controls */}
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-50 dark:bg-accent-500/15 border border-accent-200/80 dark:border-accent-500/30 text-accent-700 dark:text-accent-300 text-xs font-semibold uppercase tracking-wider">
              <Palette className="w-3.5 h-3.5" />
              Personalização Sem FOUC
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 dark:text-white tracking-tight leading-[1.1]">
              Adapta-se ao seu estilo{' '}
              <span className="font-editorial italic font-normal text-accent-600 dark:text-accent-300">
                em tempo real
              </span>
              .
            </h2>

            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              No Finance OS, escolha entre 5 presets curados, 20 tons adicionais ou qualquer código
              HEX livre — o motor gera dinamicamente os 11 tons de acento e harmoniza o cabeçalho
              atmosférico instantaneamente. Experimente agora nesta própria página:
            </p>

            {/* Interactive Preset Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ACCENT_PRESETS.map((preset) => {
                const active = accentTheme === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onChangeAccent(preset.id)}
                    className={`flex items-center justify-between gap-3 p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-accent-50/90 dark:bg-accent-500/15 border-accent-400 dark:border-accent-400/60 shadow-sm'
                        : 'velora-card hover:border-accent-300 dark:hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="w-8 h-8 rounded-xl shrink-0 shadow-inner flex items-center justify-center text-white"
                        style={{ backgroundColor: preset.swatch }}
                      >
                        {active && <Check className="w-4 h-4 stroke-[2.5]" />}
                      </span>
                      <div className="min-w-0">
                        <span className="block text-sm font-semibold text-slate-900 dark:text-white truncate">
                          {preset.name}
                        </span>
                        <span className="block text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {preset.description}
                        </span>
                      </div>
                    </div>
                    <span className="text-[10.5px] font-mono text-slate-400 shrink-0">
                      {preset.hex}
                    </span>
                  </button>
                );
              })}

              {/* Surface Mode Toggle Card */}
              <button
                type="button"
                onClick={onToggleDark}
                className="flex items-center justify-between gap-3 p-3.5 rounded-2xl velora-card hover:border-accent-300 dark:hover:border-white/20 text-left transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center shrink-0">
                    {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  </span>
                  <div>
                    <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                      {isDark ? 'Deep Ocean Slate' : 'Ice-Mist Clean'}
                    </span>
                    <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                      Clique para alternar superfície
                    </span>
                  </div>
                </div>
                <span className="text-[10.5px] font-semibold text-accent-600 dark:text-accent-300">
                  {isDark ? 'Escuro' : 'Claro'}
                </span>
              </button>
            </div>
          </div>

          {/* Right Column: Live Member Card & 8 Vector Avatars Preview */}
          <div className="lg:col-span-6">
            <div className="velora-card p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-accent-600 dark:text-accent-300">
                    Perfil Redesenhado v3.0
                  </span>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mt-0.5">
                    Cartão de Membro &amp; 8 Avatares Vetoriais
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold">
                  <Sparkles className="w-3 h-3" /> Auto-save
                </span>
              </div>

              {/* Member Card Preview */}
              <div className="velora-hero-backdrop rounded-2xl p-5 text-white shadow-lg border border-white/15">
                <div className="flex items-center gap-4">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-lg font-bold text-white shadow-md ring-2 ring-white/30 shrink-0 transition-all"
                    style={{
                      backgroundImage: `linear-gradient(135deg, ${selectedAvatar.from}, ${selectedAvatar.to})`,
                    }}
                  >
                    {selectedAvatar.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-base font-semibold truncate">Rafael Mendes</p>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/18 text-[10px] font-semibold">
                        <UserCheck className="w-3 h-3 text-emerald-300" />
                        {selectedAvatar.label}
                      </span>
                    </div>
                    <p className="text-xs text-white/75 mt-0.5 truncate">
                      Engenheiro de Software · Foco em independência financeira
                    </p>
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-[10.5px] text-white/80 mb-1">
                        <span>Completude do perfil</span>
                        <span className="font-mono-numbers font-semibold">100%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/20 overflow-hidden">
                        <div className="h-full w-full rounded-full bg-emerald-300" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 8 Full-Bleed Vector Avatars Selector */}
              <div>
                <span className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-3">
                  Escolha um avatar vetorial full-bleed (ou envie sua foto com corte automático):
                </span>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                  {AVATARS.map((av) => {
                    const active = selectedAvatar.id === av.id;
                    return (
                      <button
                        key={av.id}
                        type="button"
                        onClick={() => setSelectedAvatar(av)}
                        title={av.label}
                        className={`group flex flex-col items-center gap-1.5 p-1.5 rounded-xl transition-all cursor-pointer ${
                          active
                            ? 'bg-accent-50 dark:bg-accent-500/15 ring-2 ring-accent-500'
                            : 'hover:bg-slate-100 dark:hover:bg-white/6'
                        }`}
                      >
                        <span
                          className="w-9 h-9 rounded-xl flex items-center justify-center text-[11px] font-bold text-white shadow-xs"
                          style={{
                            backgroundImage: `linear-gradient(135deg, ${av.from}, ${av.to})`,
                          }}
                        >
                          {av.initials}
                        </span>
                        <span className="text-[10px] font-medium text-slate-600 dark:text-slate-300 truncate max-w-full">
                          {av.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
