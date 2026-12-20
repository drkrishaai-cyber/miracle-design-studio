import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = resolve(fileURLToPath(new URL('.', import.meta.url)), '..');
const env = { ...process.env, PROD: '1' };

const tsc = spawnSync(
  process.execPath,
  [resolve(rootDir, 'node_modules/typescript/bin/tsc'), '--noEmit'],
  { cwd: rootDir, env, stdio: 'inherit' },
);
if (tsc.status !== 0) {
  process.exit(tsc.status ?? 1);
}

const vite = spawnSync(
  process.execPath,
  [resolve(rootDir, 'node_modules/vite/bin/vite.js'), 'build'],
  { cwd: rootDir, env, stdio: 'inherit' },
);
process.exit(vite.status ?? 1);
