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
if (env.REQUESTED_TC_IDS !== undefined) {
  const ids = env.REQUESTED_TC_IDS.split(/[\s,]+/).filter(Boolean).map(id => id.replace(/^@/, ''));
  if (!ids.length || ids.some(id => !/^TC-[A-Z0-9]+-\d{3,}[a-z]?$/.test(id)) || new Set(ids).size !== ids.length) {
    console.error('REQUESTED_TC_IDS must contain unique valid TC IDs'); process.exit(1);
  }
  if (args.some(arg => arg === '--grep' || arg.startsWith('--grep='))) {
    console.error('Use REQUESTED_TC_IDS or --grep, not both'); process.exit(1);
  }
  args.push('--grep', `(?:${ids.join('|')})(?![A-Za-z0-9])`);
}
if (target === 'app' && (!env.BASE_URL || !env.PROJECT)) {
  console.error('test:app requires BASE_URL and PROJECT. No application tests ran.');
  process.exit(1);
}
const npx = process.platform === 'win32' ? 'npx.cmd' : 'npx';
for (const command of [
  ['bddgen'],
  ['playwright', 'test', ...(target === 'journey' && env.REQUESTED_TC_IDS === undefined ? ['--grep', '@e2e'] : []), ...args],
]) {
  const result = spawnSync(npx, command, { cwd, env, stdio: 'inherit', shell: process.platform === 'win32' });
  if (result.error) console.error(result.error.message);
  if (result.status !== 0) process.exit(result.status || 1);
}
