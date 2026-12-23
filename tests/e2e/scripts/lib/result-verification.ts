import fs from 'node:fs';
import path from 'node:path';
import { assertSchema } from './schema.js';
import { commandVerdict, type CommandResult } from './verification.js';
import { ROOT, TEST_ROOT } from './features.js';
import { validateRunReport, type RunReport } from './history.js';
import { verifyInputs, validateManifest, hash, type RunManifest } from './provenance.js';
export function verifyReportIdentity(report: unknown, manifest: RunManifest, processExit: number | null): RunReport {
  validateRunReport(report);
  validateManifest(manifest);
  if (report.runId !== manifest.runId || report.inputHash !== manifest.inputHash || report.project !== manifest.project || report.target !== manifest.target ||
      report.startedAt !== manifest.startedAt || report.revision !== manifest.revision || report.dirty !== manifest.dirty ||
      JSON.stringify(report.command) !== JSON.stringify(manifest.command) || JSON.stringify(report.requested) !== JSON.stringify(manifest.requested)) throw new Error('Stale result or run identity/scope mismatch');
  if (report.verdict === 'PASS' && processExit !== 0) throw new Error('PASS contradicts runner exit status');
  if (report.verdict !== 'PASS' && processExit === 0) throw new Error('Nonpassing gate contradicts runner exit status');
  return report;
}
export function verifyResult(value: unknown, manifest: RunManifest, processExit: number | null, root = ROOT): RunReport {
  verifyInputs(manifest, root);
  const report = verifyReportIdentity(value, manifest, processExit);
  const reportRoot = fs.realpathSync(path.join(root, 'tests/e2e/reports'));
  for (const item of report.cases) for (const attempt of item.attempts) for (const attachment of attempt.attachments) {
    if (!attachment.path) throw new Error(`Evidence attachment has no durable path: ${attachment.name}`);
    const file = fs.realpathSync(path.resolve(root, 'tests/e2e', attachment.path));
    if (!file.startsWith(reportRoot + path.sep) || !fs.statSync(file).isFile()) throw new Error(`Missing or unsafe attachment: ${attachment.name}`);
    if (!attachment.sha256 || hash(fs.readFileSync(file)) !== attachment.sha256) throw new Error(`Evidence content changed: ${attachment.name}`);
  }
  return report;
}
export type Execution = { schema: 'workflow-execution/v1'; runId: string; verdict: string; commands: CommandResult[] };
export function verifyExecution(value: unknown, manifest: RunManifest): asserts value is Execution {
  assertSchema('execution-v1.schema.json', value);
  const execution = value as Execution;
  if (execution.runId !== manifest.runId || execution.commands.length !== manifest.verificationCommands.length ||
      execution.verdict !== commandVerdict(execution.commands)) throw new Error('Execution log identity, count, or verdict mismatch');
  let stopped = false;
  execution.commands.forEach((actual, index) => {
    const expected = manifest.verificationCommands[index];
    if (actual.index !== index || actual.cwd !== expected.cwd || JSON.stringify(actual.argv) !== JSON.stringify(expected.argv)) throw new Error('Execution command differs from frozen plan');
    if (stopped) {
      if (actual.outcome !== 'SKIPPED' || actual.exit_code !== null || actual.duration_seconds !== null || actual.stdout_tail !== null || actual.stderr_tail !== null) throw new Error('Invalid skipped command after fail-fast stop');
    } else {
      if (actual.outcome === 'SKIPPED' || actual.duration_seconds === null ||
          actual.outcome === 'PASS' && actual.exit_code !== 0 ||
          actual.outcome === 'FAIL' && (actual.exit_code === null || actual.exit_code === 0) ||
          actual.outcome === 'ERROR' && actual.exit_code !== null) throw new Error('Execution outcome contradicts process facts');
      if (actual.outcome !== 'PASS') stopped = true;
    }
  });
  if (JSON.stringify(manifest.verificationCommands.at(-1)?.argv) !== JSON.stringify(manifest.command)) throw new Error('Browser command differs from manifest plan');
}
export function verifyLatest(root = ROOT) {
  const directory = path.join(root, 'tests/e2e/reports/gate');
  const manifest = JSON.parse(fs.readFileSync(path.join(directory, 'run-manifest.json'), 'utf8'));
  const report = JSON.parse(fs.readFileSync(path.join(directory, 'results.json'), 'utf8'));
  const execution: unknown = JSON.parse(fs.readFileSync(path.join(directory, 'execution.json'), 'utf8'));
  verifyInputs(manifest, root);
  verifyExecution(execution, manifest);
  const last = execution.commands.at(-1)!;
  if (last.outcome === 'SKIPPED') throw new Error('Browser execution is missing');
  const verified = verifyResult(report, manifest, last.exit_code, root);
  const decision = JSON.parse(fs.readFileSync(path.join(directory, 'verification.json'), 'utf8'));
  if (decision.schema !== 'workflow-verification-result/v1' || decision.runId !== manifest.runId || decision.verdict !== verified.verdict || decision.integrityError !== null) throw new Error('Stored verification decision is missing or contradicts current evidence');
  return verified;
}
