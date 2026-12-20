import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';

const rootDir = fileURLToPath(new URL('.', import.meta.url));

function demoModeProductionGuard(): Plugin {
  return {
    name: 'demo-mode-production-guard',
    buildStart() {
      if (process.env.PROD !== '1') return;

      const contentFile = readFileSync(resolve(rootDir, 'src/content.ts'), 'utf8');
      const match = contentFile.match(/export\s+const\s+DEMO_MODE\s*=\s*(true|false)\s*;/);
      if (!match) {
        this.error('Production build blocked: could not verify DEMO_MODE flag in src/content.ts.');
      }
      if (match[1] === 'true') {
        this.error(
          'Production build blocked: DEMO_MODE is true in src/content.ts. Confirm real studio details, update DEMO_LINK_NUMBER, and set DEMO_MODE = false before shipping.',
        );
      }
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [demoModeProductionGuard()],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
  },
});
