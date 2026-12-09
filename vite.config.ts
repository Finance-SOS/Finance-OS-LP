import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ command }) => {
  const envBase = process.env.VITE_BASE_PATH;
  const base =
    envBase !== undefined
      ? envBase
      : command === 'build'
        ? '/Finance-OS-LP/'
        : '/';

  return {
    base,
    plugins: [react(), tailwindcss()],
  };
});
