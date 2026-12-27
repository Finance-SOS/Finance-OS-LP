export type AccentThemeId = 'teal' | 'emerald' | 'cyan' | 'rose' | 'amber';

export interface AccentPreset {
  id: AccentThemeId;
  name: string;
  swatch: string;
  hex: string;
  description: string;
}

export const ACCENT_PRESETS: AccentPreset[] = [
  {
    id: 'teal',
    name: 'Ocean Teal',
    swatch: '#156773',
    hex: '#156773',
    description: 'Assinatura atmosférica v3.0',
  },
  {
    id: 'emerald',
    name: 'Esmeralda',
    swatch: '#059669',
    hex: '#059669',
    description: 'Foco em crescimento e metas',
  },
  {
    id: 'cyan',
    name: 'Azul Petróleo',
    swatch: '#1f5c7a',
    hex: '#1f5c7a',
    description: 'Sobriedade executiva',
  },
  {
    id: 'rose',
    name: 'Bordô',
    swatch: '#b82d43',
    hex: '#b82d43',
    description: 'Contraste editorial marcante',
  },
  {
    id: 'amber',
    name: 'Ocre Dourado',
    swatch: '#a85b18',
    hex: '#a85b18',
    description: 'Quente e minimalista',
  },
];

export const APP_URL = 'https://www.osfinance.com.br/';
export const APP_DISPLAY_DOMAIN = 'osfinance.com.br';
export const RELEASES_URL = 'https://github.com/Finance-SOS/Finance-OS-Releases/releases/latest';
export const DOCS_URL = 'https://finance-sos.github.io/Finance-OS-Docs/';
export const STATUS_URL = 'https://finance-sos.github.io/Finance-OS-Status/';
export const CALCULATORS_URL = 'https://www.osfinance.com.br/calculadoras';
export const GUIDES_URL = 'https://www.osfinance.com.br/guias';
export const ANDROID_APK_RELEASE_URL = RELEASES_URL;
