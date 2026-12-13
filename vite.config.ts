import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function normalizeBasePath(raw?: string): string {
  const clean = (raw || '').trim();
  if (!clean || clean === '/') return '/';
  const collapsed = clean.replace(/\/+/g, '/').replace(/^\/+|\/+$/g, '');
  return collapsed ? `/${collapsed}/` : '/';
}

export default defineConfig(({ command }) => {
  const envBase = process.env.VITE_BASE_PATH;
  const base =
    envBase !== undefined
      ? normalizeBasePath(envBase)
      : command === 'build'
        ? '/Finance-OS-LP/'
        : '/';

  return {
    base,
    plugins: [react(), tailwindcss()],
  };
});
