import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { createRequire } from 'node:module';
import { ROOT, TEST_ROOT, records, validateRecord } from './lib/features.js';
import { makeManifest } from './lib/provenance.js';
import { commandVerdict, runCommands, type VerificationCommand } from './lib/verification.js';
import { verifyResult, verifyExecution } from './lib/result-verification.js';
import { requestedIds } from '../src/support/gate.js';
const require = createRequire(import.meta.url);
const [target = 'example', ...args] = process.argv.slice(2);
const directory = path.join(TEST_ROOT, 'reports/gate');
const attemptId = randomUUID();
const attemptStartedAt = new Date().toISOString();
fs.rmSync(directory, { recursive: true, force: true });
fs.mkdirSync(directory, { recursive: true });
try {
  if (!['example', 'journey', 'app'].includes(target)) throw new Error('Unknown test target');
  if (args.some(arg => arg !== '--headed' && !/^--workers=[1-9]\d*$/.test(arg))) throw new Error('Supported wrapper options: --headed, --workers=N. Select cases with REQUESTED_TC_IDS; runner/reporter/scope overrides are forbidden.');
  const env: NodeJS.ProcessEnv = { ...process.env, TEST_TARGET: target === 'app' ? 'app' : 'example' };
  if (target !== 'app') env.PROJECT = 'example';
  if (target === 'journey') env.INCLUDE_E2E = '1';
  if (!env.PROJECT || !/^[a-z0-9][a-z0-9-]*$/.test(env.PROJECT)) throw new Error('PROJECT must be a lowercase slug');
  if (target === 'app' && !env.BASE_URL) throw new Error('test:app requires BASE_URL and PROJECT');
  const baseURL = target === 'app' ? env.BASE_URL! : 'http://127.0.0.1:4173';
  const url = new URL(baseURL);
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.search || url.hash) throw new Error('BASE_URL must be HTTP(S) without credentials, query, or fragment');
  const all = records().filter(record => record.project === env.PROJECT);
  const excluded = ['@out-of-scope', env.INCLUDE_E2E !== '1' && '@e2e', env.INCLUDE_MONKEY !== '1' && '@monkey', env.INCLUDE_NOT_IMPLEMENTED !== '1' && '@not-implemented', env.INCLUDE_USABILITY !== '1' && '@usability'].filter(Boolean);
  const requested = requestedIds(env.REQUESTED_TC_IDS);
  const active = all.filter(record => !record.tags.some(tag => excluded.includes(tag)) && (target !== 'journey' || requested || record.tags.includes('@e2e')));
  const available = active.flatMap(record => record.ids);
  const ids = requested || available;
  if (!ids.length) throw new Error('No tests selected');
  for (const id of ids) if (!available.includes(id)) throw new Error(`Requested TC is absent or excluded; enable its layer explicitly: ${id}`);
  active.filter(record => record.ids.some(id => ids.includes(id))).forEach(record => validateRecord(record));
  env.REQUESTED_TC_IDS = ids.join(',');
  const node = process.execPath;
  const tsx = require.resolve('tsx/cli');
  const tsc = path.join(path.dirname(require.resolve('typescript/package.json')), 'bin/tsc');
  const bdd = path.join(path.dirname(require.resolve('playwright-bdd/package.json')), 'dist/cli/index.js');
  const playwright = require.resolve('@playwright/test/cli');
  const argv = [node, playwright, 'test', '--grep', `(?:${ids.join('|')})(?![A-Za-z0-9])`, ...args];
  const timeout = Number(env.WORKFLOW_TIMEOUT_SECONDS || 300);
  if (!Number.isInteger(timeout) || timeout < 1 || timeout > 3600) throw new Error('WORKFLOW_TIMEOUT_SECONDS must be 1..3600');
  const command = (argv: string[]): VerificationCommand => ({ cwd: 'tests/e2e', argv, timeout_seconds: timeout });
  const commands = [command([node, tsc, '--noEmit']), command([node, tsx, 'scripts/validate-steps.ts']), command([node, bdd]), command(argv)];
  const manifest = makeManifest(env.PROJECT, target, ids, argv, all, baseURL, commands);
  manifest.runId = attemptId;
  manifest.startedAt = attemptStartedAt;
  const manifestPath = path.join(directory, 'run-manifest.json');
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
  env.WORKFLOW_RUN_MANIFEST = manifestPath;
  const results = await runCommands(commands, ROOT, env);
  const execution = { schema: 'workflow-execution/v1', runId: manifest.runId, verdict: commandVerdict(results), commands: results };
  fs.writeFileSync(path.join(directory, 'execution.json'), JSON.stringify(execution, null, 2) + '\n');
  verifyExecution(execution, manifest);
  for (const result of results) {
    console.log(`${result.outcome}: ${result.argv.slice(1).join(' ')}`);
    if (result.stdout_tail) process.stdout.write(result.stdout_tail);
    if (result.stderr_tail) process.stderr.write(result.stderr_tail);
  }
  let verdict: string = commandVerdict(results);
  let integrityError: string | undefined;
  if (results.at(-1)?.outcome !== 'SKIPPED') {
    try {
      const report = JSON.parse(fs.readFileSync(path.join(directory, 'results.json'), 'utf8'));
      verdict = verifyResult(report, manifest, results.at(-1)!.exit_code).verdict;
    } catch (error) { verdict = 'ERROR'; integrityError = String(error); }
  }
  const decision = { schema: 'workflow-verification-result/v1', runId: manifest.runId, verdict, integrityError: integrityError || null };
  fs.writeFileSync(path.join(directory, 'verification.json'), JSON.stringify(decision, null, 2) + '\n');
  const round = path.join(TEST_ROOT, 'reports/rounds', manifest.runId);
  fs.mkdirSync(round, { recursive: true });
  for (const file of fs.readdirSync(directory)) if (fs.statSync(path.join(directory, file)).isFile()) fs.copyFileSync(path.join(directory, file), path.join(round, file));
  console.log(`${verdict}: reports/rounds/${manifest.runId}/verification.json`);
  if (integrityError) console.error(integrityError);
  if (verdict !== 'PASS') process.exitCode = 1;
} catch (error) {
  fs.writeFileSync(path.join(directory, 'verification.json'), JSON.stringify({ schema: 'workflow-verification-result/v1', runId: attemptId, startedAt: attemptStartedAt, verdict: 'ERROR', integrityError: String(error) }, null, 2) + '\n');
  const round = path.join(TEST_ROOT, 'reports/rounds', attemptId);
  fs.mkdirSync(round, { recursive: true });
  for (const file of fs.readdirSync(directory)) if (fs.statSync(path.join(directory, file)).isFile()) fs.copyFileSync(path.join(directory, file), path.join(round, file));
  console.error(`ERROR: ${String(error)}; evidence: reports/rounds/${attemptId}/verification.json`); process.exitCode = 1;
}
