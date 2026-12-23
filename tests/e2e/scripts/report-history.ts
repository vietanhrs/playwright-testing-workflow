import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { verifyLatest, verifyExecution, verifyReportIdentity } from './lib/result-verification.js';
import { TEST_ROOT } from './lib/features.js';
import { hash } from './lib/provenance.js';
import { escapeHtml } from './lib/coverage.js';
import { mask, validateRunReport, type RunReport } from './lib/history.js';
const [project] = process.argv.slice(2);
if (!project || !/^[a-z0-9][a-z0-9-]*$/.test(project)) throw new Error('Usage: report:history -- <project>');
const report = verifyLatest();
if (report.project !== project) throw new Error(`Report belongs to ${report.project}, not ${project}`);
const history = path.join(TEST_ROOT, 'reports/history', project);
const dir = path.join(history, report.runId);
if (fs.existsSync(dir)) throw new Error(`Round already archived: ${report.runId}`);
const staging = path.join(history, `.pending-${report.runId}-${randomUUID()}`);
try {
  fs.mkdirSync(path.join(staging, 'assets'), { recursive: true });
  const copy = structuredClone(report);
  copy.command = copy.command.map(mask);
  let sequence = 0;
  for (const item of copy.cases) for (const attempt of item.attempts) {
    attempt.errors = attempt.errors.map(mask);
    for (const attachment of attempt.attachments) {
      if (!attachment.path) throw new Error(`Missing attachment path: ${attachment.name}`);
      const file = fs.realpathSync(path.resolve(TEST_ROOT, attachment.path));
      if (!file.startsWith(fs.realpathSync(path.join(TEST_ROOT, 'reports')) + path.sep)) throw new Error(`Evidence outside reports: ${attachment.name}`);
      const bytes = fs.readFileSync(file);
      if (hash(bytes) !== attachment.sha256) throw new Error(`Evidence changed during archive: ${attachment.name}`);
      const destination = `assets/${++sequence}${path.extname(file)}`;
      fs.writeFileSync(path.join(staging, destination), bytes);
      attachment.path = destination;
    }
  }
  fs.writeFileSync(path.join(staging, 'run.json'), JSON.stringify(copy, null, 2) + '\n');
  for (const file of ['gate-decision.md', 'run-manifest.json', 'verification.json', 'execution.json']) {
    fs.copyFileSync(path.join(TEST_ROOT, 'reports/gate', file), path.join(staging, file));
  }
  // A failed copy or validation leaves no half-archived round that blocks a retry.
  fs.renameSync(staging, dir);
} catch (error) {
  fs.rmSync(staging, { recursive: true, force: true });
  throw error;
}
const rounds = fs.readdirSync(history, { withFileTypes: true }).filter(entry => entry.isDirectory() && !entry.name.startsWith('.')).map(entry => {
  let report: RunReport | undefined;
  let note = 'UNVERIFIED';
  try {
    const value: unknown = JSON.parse(fs.readFileSync(path.join(history, entry.name, 'run.json'), 'utf8'));
    if ((value as { schema?: string })?.schema === 'workflow-run/v1') note = 'LEGACY / UNVERIFIED';
    else {
      validateRunReport(value);
      const manifest = JSON.parse(fs.readFileSync(path.join(history, entry.name, 'run-manifest.json'), 'utf8'));
      const execution: unknown = JSON.parse(fs.readFileSync(path.join(history, entry.name, 'execution.json'), 'utf8'));
      verifyExecution(execution, manifest);
      verifyReportIdentity(value, manifest, execution.commands.at(-1)!.exit_code);

      const decision = JSON.parse(fs.readFileSync(path.join(history, entry.name, 'verification.json'), 'utf8'));
      if (decision.runId !== value.runId || decision.verdict !== value.verdict || decision.integrityError !== null) throw new Error('Archived verification mismatch');
      for (const item of value.cases) for (const attempt of item.attempts) for (const attachment of attempt.attachments) {
        if (!attachment.path) throw new Error('Archived evidence path missing');
        const roundRoot = fs.realpathSync(path.join(history, entry.name));
        const file = fs.realpathSync(path.resolve(roundRoot, attachment.path));
        if (!file.startsWith(roundRoot + path.sep) || hash(fs.readFileSync(file)) !== attachment.sha256) throw new Error('Archived evidence changed');
      }
      report = value; note = value.verdict;
    }
  } catch { /* Preserve old/unreadable evidence and label it; never promote it to PASS. */ }
  return { directory: entry.name, report, note };
}).sort((a, b) => (b.report?.startedAt || b.directory).localeCompare(a.report?.startedAt || a.directory));
const rows = rounds.map(round => `<tr><td><a href="${escapeHtml(round.directory)}/run.json">${escapeHtml(round.report?.startedAt || round.directory)}</a></td><td>${round.note}</td><td>${round.report?.selected ?? '—'}</td><td>${round.report?.cases.filter(c => c.boundary === 'live-api').length ?? '—'}</td><td>${round.report?.cases.filter(c => c.boundary === 'mocked-api').length ?? '—'}</td><td><a href="${escapeHtml(round.directory)}/gate-decision.md">Evidence</a></td></tr>`).join('');
const index = path.join(history, 'index.html');
const temporaryIndex = path.join(history, `.index-${randomUUID()}.html`);
fs.writeFileSync(temporaryIndex, `<!doctype html><html lang="en"><meta charset="utf-8"><title>Execution history</title><style>body{font:16px system-ui;max-width:1000px;margin:3rem auto}td,th{padding:1rem;border:1px solid #ccc}table{border-collapse:collapse}</style><h1>Execution history — ${escapeHtml(project)}</h1><p>Archived rounds describe their original inputs and execution boundary. Mocked cases do not prove live integration. Legacy v1, unsupported, or changed evidence is retained and marked unverified. Review artifacts before sharing.</p><table><thead><tr><th>Round</th><th>Gate</th><th>Cases</th><th>Live API</th><th>Mocked API</th><th>Evidence</th></tr></thead><tbody>${rows}</tbody></table></html>\n`);
fs.renameSync(temporaryIndex, index);
console.log(`Archived ${report.runId}; dashboard: ${path.relative(TEST_ROOT, history)}/index.html`);
