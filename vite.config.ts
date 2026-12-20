import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        mumbai3bhk: resolve(__dirname, 'projects/mumbai-3bhk-concept.html'),
        commercialWorkspace: resolve(__dirname, 'projects/commercial-workspace-concept.html'),
        compact2bhk: resolve(__dirname, 'projects/compact-2bhk-concept.html'),
      },
    },
  },
});
