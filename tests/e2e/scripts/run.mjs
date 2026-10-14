import { spawnSync } from 'node:child_process';
import { rmSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const cwd = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [target = 'example', ...args] = process.argv.slice(2);
const env = { ...process.env, TEST_TARGET: target === 'app' ? 'app' : 'example' };
if (target !== 'app') env.PROJECT = 'example';
if (target === 'journey') env.INCLUDE_E2E = '1';
rmSync(path.join(cwd, 'reports/gate'), { recursive: true, force: true });
mkdirSync(path.join(cwd, 'reports/gate'), { recursive: true });
if (target === 'app' && (!env.BASE_URL || !env.PROJECT)) {
  console.error('test:app requires BASE_URL and PROJECT. No application tests ran.');
  process.exit(1);
}
const npx = process.platform === 'win32' ? 'npx.cmd' : 'npx';
for (const command of [
  ['bddgen'],
  ['playwright', 'test', ...(target === 'journey' ? ['--grep', '@e2e'] : []), ...args],
]) {
  const result = spawnSync(npx, command, { cwd, env, stdio: 'inherit', shell: process.platform === 'win32' });
  if (result.error) console.error(result.error.message);
  if (result.status !== 0) process.exit(result.status || 1);
}
