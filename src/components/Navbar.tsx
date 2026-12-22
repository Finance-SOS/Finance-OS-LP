import React, { useState, useEffect } from 'react';
import {
  Wallet,
  Sun,
  Moon,
  Menu,
  X,
  ArrowUpRight,
} from 'lucide-react';
import { ACCENT_PRESETS, APP_URL, type AccentThemeId } from '../lib/themes';
import { useReveal } from './MotionPrimitives';

interface NavbarProps {
  isDark: boolean;
  onToggleDark: () => void;
  accentTheme: AccentThemeId;
  onChangeAccent: (accent: AccentThemeId) => void;
}

const NAV_LINKS = [
  { href: '#preview', label: 'Preview' },
  { href: '#funcionalidades', label: 'Recursos' },
  { href: '#personalizacao', label: 'Temas' },
  { href: '#recursos-gratuitos', label: 'Guias & Calc.' },
  { href: '#seguranca', label: 'Segurança & LGPD' },
  { href: '#como-funciona', label: 'Como Funciona' },
  { href: '#faq', label: 'FAQ' },
];

export const Navbar: React.FC<NavbarProps> = ({
  isDark,
  onToggleDark,
  accentTheme,
  onChangeAccent,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { visible: entered } = useReveal({ immediate: true });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        scrolled
          ? 'py-2.5 bg-white/84 dark:bg-[#0b1317]/86 backdrop-blur-xl border-b border-slate-200/70 dark:border-white/10 shadow-sm'
          : 'py-4 bg-transparent'
      }`}
      style={{
        opacity: entered ? 1 : 0.16,
        transform: entered ? 'translate3d(0, 0, 0)' : 'translate3d(0, -8px, 0)',
        transition:
          'opacity 820ms cubic-bezier(0.22, 1, 0.36, 1), transform 820ms cubic-bezier(0.16, 1, 0.3, 1), padding 420ms cubic-bezier(0.16, 1, 0.3, 1), background-color 380ms cubic-bezier(0.22, 1, 0.36, 1), border-color 380ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand */}
        <a href="#" className="flex items-center gap-2.5 group shrink-0">
          <span
            className={`w-9 h-9 rounded-full flex items-center justify-center shadow-sm transition-transform group-hover:scale-105 ${
              scrolled
                ? 'bg-accent-700 text-white dark:bg-white dark:text-[#113840]'
                : 'bg-white text-[#123b46]'
            }`}
          >
            <Wallet className="w-4.5 h-4.5 stroke-[2.2]" />
          </span>
          <div className="leading-tight">
            <span
              className={`block text-[15px] font-semibold tracking-tight transition-colors ${
                scrolled
                  ? 'text-slate-900 dark:text-white'
                  : 'text-white'
              }`}
            >
              Finanças
            </span>
            <span
              className={`block text-[9.5px] font-semibold uppercase tracking-[0.22em] transition-colors ${
                scrolled
                  ? 'text-accent-600 dark:text-accent-300'
                  : 'text-white/75'
              }`}
            >
              FINANCE OS
            </span>
          </div>
        </a>

        {/* Center Floating Pill Nav (Desktop) */}
        <nav
          aria-label="Navegação principal"
          className={`hidden lg:flex items-center gap-1 p-1 rounded-full transition-all ${
            scrolled
              ? 'bg-slate-100/90 dark:bg-white/6 border border-slate-200/80 dark:border-white/10'
              : 'velora-glass'
          }`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                scrolled
                  ? 'text-slate-600 hover:text-slate-950 hover:bg-white dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10'
                  : 'text-white/85 hover:text-white hover:bg-white/15'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Quick Accent Swatch Picker (Desktop) */}
          <div
            className={`hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border ${
              scrolled
                ? 'bg-slate-100/90 dark:bg-white/6 border-slate-200/80 dark:border-white/10'
                : 'velora-glass'
            }`}
            title="Testar paleta de cor ao vivo"
          >
            {ACCENT_PRESETS.map((preset) => {
              const active = accentTheme === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onChangeAccent(preset.id)}
                  aria-label={`Aplicar tema ${preset.name}`}
                  title={preset.name}
                  className={`w-4 h-4 rounded-full transition-all cursor-pointer ${
                    active
                      ? 'scale-115 ring-2 ring-offset-1 ring-white dark:ring-offset-[#0b1317]'
                      : 'opacity-70 hover:opacity-100 hover:scale-110'
                  }`}
                  style={{ backgroundColor: preset.swatch }}
                />
              );
            })}
          </div>

          {/* Dark / Light Toggle */}
          <button
            type="button"
            onClick={onToggleDark}
            aria-label={isDark ? 'Ativar tema claro Ice-Mist' : 'Ativar tema escuro Deep Ocean Slate'}
            title={isDark ? 'Modo Claro (Ice-Mist)' : 'Modo Escuro (Deep Ocean Slate)'}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              scrolled
                ? 'bg-slate-100 hover:bg-slate-200/80 dark:bg-white/8 dark:hover:bg-white/14 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-white/10'
                : 'velora-glass text-white hover:bg-white/22'
            }`}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* App CTA */}
          <a
            href={APP_URL}
            target="_blank"
            rel="noreferrer"
            className={`hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold caspian-cta shadow-sm ${
              scrolled
                ? 'bg-accent-600 hover:bg-accent-700 text-white'
                : 'bg-white text-[#113840] hover:bg-white/92'
            }`}
          >
            <span>Acessar App</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Abrir menu"
            className={`lg:hidden w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              scrolled
                ? 'bg-slate-100 dark:bg-white/8 text-slate-800 dark:text-white border border-slate-200/80 dark:border-white/10'
                : 'velora-glass text-white'
            }`}
          >
            {mobileOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden mt-2 mx-4 rounded-2xl bg-white/96 dark:bg-[#111e24]/96 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 shadow-xl p-4 space-y-3 caspian-popover">
          <nav className="grid grid-cols-2 gap-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/8"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-2 border-t border-slate-200/70 dark:border-white/10 flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Cor de acento
            </span>
            <div className="flex items-center gap-2">
              {ACCENT_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onChangeAccent(preset.id)}
                  aria-label={`Aplicar tema ${preset.name}`}
                  className={`w-5 h-5 rounded-full transition-transform cursor-pointer ${
                    accentTheme === preset.id
                      ? 'scale-115 ring-2 ring-accent-500 ring-offset-2 dark:ring-offset-[#111e24]'
                      : 'opacity-75'
                  }`}
                  style={{ backgroundColor: preset.swatch }}
                />
              ))}
            </div>
          </div>

          <a
            href={APP_URL}
            target="_blank"
            rel="noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-accent-600 text-white text-sm font-semibold"
          >
            <span>Acessar Finance OS</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
};
