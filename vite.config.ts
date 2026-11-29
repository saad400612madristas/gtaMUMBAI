
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/gtaMUMBAI/',
  server: {
    port: 5173,
    open: false,
  },
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
});
