import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BentoFeatures } from './components/BentoFeatures';
import { ThemeShowcase } from './components/ThemeShowcase';
import { SecuritySection } from './components/SecuritySection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { FaqAndCta } from './components/FaqAndCta';
import type { AccentThemeId } from './lib/themes';

export const App: React.FC = () => {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('finance-os-lp-theme') === 'dark';
  });

  const [accentTheme, setAccentTheme] = useState<AccentThemeId>(() => {
    if (typeof window === 'undefined') return 'teal';
    const saved = localStorage.getItem('finance-os-lp-accent') as AccentThemeId | null;
    return saved || 'teal';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('theme-transitioning');
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('finance-os-lp-theme', isDark ? 'dark' : 'light');
    const t = window.setTimeout(() => root.classList.remove('theme-transitioning'), 200);
    return () => window.clearTimeout(t);
  }, [isDark]);

  useEffect(() => {
    document.documentElement.setAttribute('data-accent-theme', accentTheme);
    localStorage.setItem('finance-os-lp-accent', accentTheme);
  }, [accentTheme]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        isDark={isDark}
        onToggleDark={() => setIsDark((prev) => !prev)}
        accentTheme={accentTheme}
        onChangeAccent={setAccentTheme}
      />
      <main className="flex-1">
        <Hero />
        <BentoFeatures />
        <ThemeShowcase
          isDark={isDark}
          onToggleDark={() => setIsDark((prev) => !prev)}
          accentTheme={accentTheme}
          onChangeAccent={setAccentTheme}
        />
        <SecuritySection />
        <HowItWorksSection />
        <FaqAndCta />
      </main>
    </div>
  );
};

export default App;
