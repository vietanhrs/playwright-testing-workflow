import fs from 'node:fs';
import path from 'node:path';
import { assertSchema } from './schema.js';
import { spawn, spawnSync } from 'node:child_process';
export type VerificationCommand = { cwd: string; argv: string[]; timeout_seconds: number; env?: { [key: string]: string }; env_files?: string[] };
export type CommandResult = { index: number; cwd: string; argv: string[]; outcome: 'PASS' | 'FAIL' | 'ERROR' | 'SKIPPED'; exit_code: number | null; duration_seconds: number | null; stdout_tail: string | null; stderr_tail: string | null; error_message?: string };
export function safePath(root: string, relative: string, directory = false) {
  if (path.isAbsolute(relative) || relative.split(/[\\/]/).includes('..') || (!directory && !relative)) throw new Error(`Unsafe repository path: ${relative}`);
  const resolvedRoot = fs.realpathSync(root);
  const resolved = fs.realpathSync(path.resolve(root, relative || '.'));
  if (resolved !== resolvedRoot && !resolved.startsWith(resolvedRoot + path.sep)) throw new Error(`Path leaves repository: ${relative}`);
  if (directory ? !fs.statSync(resolved).isDirectory() : !fs.statSync(resolved).isFile()) throw new Error(`Wrong path type: ${relative}`);
  return resolved;
}
export function validateCommands(value: unknown): asserts value is VerificationCommand[] {
  assertSchema('verification-commands-v1.schema.json', { schema: 'workflow-verification/v1', verification_commands: value });
  if (!Array.isArray(value) || !value.length) throw new Error('verification_commands must be a nonempty array');
  for (const command of value) {
    if (!command || typeof command.cwd !== 'string' || path.isAbsolute(command.cwd) || command.cwd.split(/[\\/]/).includes('..') ||
        !Array.isArray(command.argv) || !command.argv.length || !command.argv[0] || command.argv.some((arg: unknown) => typeof arg !== 'string' || arg.includes('\0')) ||
        !Number.isInteger(command.timeout_seconds) || command.timeout_seconds < 1 || command.timeout_seconds > 3600 ||
        command.env && (typeof command.env !== 'object' || Array.isArray(command.env) || Object.entries(command.env).some(([key, value]) => !/^[A-Za-z_][A-Za-z0-9_]*$/.test(key) || typeof value !== 'string')) ||
        command.env_files && (!Array.isArray(command.env_files) || command.env_files.some((file: unknown) => typeof file !== 'string' || path.isAbsolute(file) || file.split(/[\\/]/).includes('..'))) ||
        Object.keys(command).some(key => !['cwd', 'argv', 'timeout_seconds', 'env', 'env_files'].includes(key))) throw new Error('Invalid verification command: use structured argv, repository paths, string environment values, and a bounded timeout');
    if (/^(?:ba|da|z|k|c)?sh(?:\.exe)?$|^(?:cmd|powershell|pwsh)(?:\.exe)?$/i.test(path.basename(command.argv[0]))) throw new Error('Shell command interpreters are not allowed; provide executable argv directly');
  }
}
export function redact(text: string, secrets: string[] = []) {
  let result = text;
  for (const secret of [...new Set(secrets.filter(value => value.length >= 8))].sort((a, b) => b.length - a.length)) result = result.split(secret).join('[redacted]');
  return result.replace(/\bBearer\s+\S+/gi, 'Bearer [redacted]').replace(/\b(token|password|secret|api[_-]?key)\s*[=:]\s*[^\s,;]+/gi, '$1=[redacted]');
}
export function outputTail(text: string, secrets: string[] = [], limit = 65536) {
  // Redact the full captured output before truncating; never leave a partial secret at the cut.
  return Buffer.from(redact(text, secrets)).subarray(-limit).toString('utf8');
}
async function execute(argv: string[], cwd: string, env: NodeJS.ProcessEnv, timeout: number) {
  return await new Promise<{ status: number | null; stdout: string; stderr: string; error?: string }>(resolve => {
    const child = spawn(argv[0], argv.slice(1), { cwd, env, shell: false, detached: process.platform !== 'win32', stdio: ['ignore', 'pipe', 'pipe'] });
    const output: { stdout: Buffer[]; stderr: Buffer[] } = { stdout: [], stderr: [] };
    let bytes = 0;
    let error: string | undefined;
    const killTree = () => {
      if (!child.pid) return;
      if (process.platform === 'win32') {
        // Terminate the tree while the parent still exists, so descendants remain discoverable.
        const killed = spawnSync('taskkill', ['/PID', String(child.pid), '/T', '/F'], { shell: false, timeout: 5000, stdio: 'ignore' });
        if (killed.status !== 0) child.kill('SIGKILL');
      } else {
        try { process.kill(-child.pid, 'SIGKILL'); } catch { child.kill('SIGKILL'); }
      }
    };
    const timer = setTimeout(() => { error = `Exceeded timeout_seconds=${timeout}; process tree terminated`; killTree(); }, timeout * 1000);
    const interrupted = () => { error = 'Interrupted; process tree terminated'; killTree(); };
    process.once('SIGINT', interrupted); process.once('SIGTERM', interrupted);
    for (const channel of ['stdout', 'stderr'] as const) child[channel].on('data', (chunk: Buffer) => {
      bytes += chunk.length;
      if (bytes > 16 * 1024 * 1024) {
        error = 'Captured output exceeded 16 MiB; process tree terminated; output discarded';
        output.stdout = []; output.stderr = []; killTree();
      } else if (!error?.startsWith('Captured output')) output[channel].push(chunk);
    });
    child.once('error', cause => { error = cause.message; });
    child.once('close', (status, signal) => {
      clearTimeout(timer); process.removeListener('SIGINT', interrupted); process.removeListener('SIGTERM', interrupted);
      resolve({ status: error || signal ? null : status,
        stdout: Buffer.concat(output.stdout).toString('utf8'), stderr: Buffer.concat(output.stderr).toString('utf8'),
        error: error || (signal ? `Terminated by ${signal}` : undefined) });
    });
  });
}
export async function runCommands(commands: VerificationCommand[], root: string, baseEnv: NodeJS.ProcessEnv = process.env): Promise<CommandResult[]> {
  validateCommands(commands);
  let stopped = false;
  const secrets = Object.entries(baseEnv).filter(([key]) => /token|password|secret|key|credential/i.test(key)).map(([, value]) => value || '');
  const results: CommandResult[] = [];
  for (const [index, command] of commands.entries()) {
    const result: CommandResult = { index, cwd: command.cwd, argv: command.argv.map(arg => redact(arg, secrets)), outcome: 'SKIPPED', exit_code: null, duration_seconds: null, stdout_tail: null, stderr_tail: null };
    results.push(result);
    if (stopped) continue;
    const started = Date.now();
    try {
      const cwd = safePath(root, command.cwd, true);
      const env = { ...baseEnv };
      for (const file of command.env_files || []) {
        const text = fs.readFileSync(safePath(root, file), 'utf8');
        for (const line of text.split(/\r?\n/)) {
          if (!line.trim() || line.trimStart().startsWith('#')) continue;
          const match = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/.exec(line);
          if (!match) throw new Error(`Invalid dotenv entry in ${file}`);
          const value = match[2].replace(/^(['"])(.*)\1$/, '$2');
          env[match[1]] = value; secrets.push(value);
        }
      }
      Object.assign(env, command.env || {});
      secrets.push(...Object.entries(command.env || {}).filter(([key]) => /token|password|secret|key|credential/i.test(key)).map(([, value]) => value));
      result.argv = command.argv.map(arg => redact(arg, secrets));
      const proc = await execute(command.argv, cwd, env, command.timeout_seconds);
      result.stdout_tail = outputTail(proc.stdout, secrets);
      result.stderr_tail = outputTail(proc.stderr, secrets);
      result.exit_code = proc.status;
      result.outcome = proc.error || proc.status === null ? 'ERROR' : proc.status === 0 ? 'PASS' : 'FAIL';
      if (proc.error) result.error_message = redact(proc.error, secrets);
    } catch (error) {
      result.outcome = 'ERROR'; result.error_message = redact(String(error), secrets);
    }
    result.duration_seconds = (Date.now() - started) / 1000;
    if (result.outcome !== 'PASS') stopped = true;
  }
  return results;
}
export function commandVerdict(results: CommandResult[]) {
  if (!results.length || results.some(result => result.outcome === 'ERROR')) return 'ERROR';
  if (results.some(result => result.outcome === 'FAIL')) return 'FAIL';
  return results.every(result => result.outcome === 'PASS') ? 'PASS' : 'ERROR';
}
