import fs from 'node:fs';
import path from 'node:path';
import { TEST_ROOT } from './lib/features.js';
import { escapeHtml } from './lib/coverage.js';
import { mask, validateRunReport, type RunReport } from './lib/history.js';
const [project] = process.argv.slice(2);
if (!project || !/^[a-z0-9][a-z0-9-]*$/.test(project)) throw new Error('Usage: report:history -- <project>');
const source = path.join(TEST_ROOT, 'reports/gate/results.json');
const report: unknown = JSON.parse(fs.readFileSync(source, 'utf8'));
validateRunReport(report);
if (report.project !== project) throw new Error(`Report belongs to ${report.project}, not ${project}`);
const history = path.join(TEST_ROOT, 'reports/history', project);
const dir = path.join(history, report.runId);
if (fs.existsSync(dir)) throw new Error(`Round already archived: ${report.runId}`);
fs.mkdirSync(path.join(dir, 'assets'), { recursive: true });
const copy = structuredClone(report);
copy.command = copy.command.map(mask);
let sequence = 0;
for (const item of copy.cases) for (const attempt of item.attempts) {
  attempt.errors = attempt.errors.map(mask);
  for (const attachment of attempt.attachments) {
    if (!attachment.path) continue;
    const file = path.resolve(TEST_ROOT, attachment.path);
    if (!file.startsWith(path.join(TEST_ROOT, 'reports') + path.sep) || !fs.existsSync(file)) throw new Error(`Evidence unavailable or outside reports: ${attachment.path}`);
    const destination = `assets/${++sequence}${path.extname(file)}`;
    fs.copyFileSync(file, path.join(dir, destination));
    attachment.path = destination;
  }
}
fs.writeFileSync(path.join(dir, 'run.json'), JSON.stringify(copy, null, 2) + '\n');
fs.copyFileSync(path.join(TEST_ROOT, 'reports/gate/gate-decision.md'), path.join(dir, 'gate-decision.md'));
const rounds: RunReport[] = fs.readdirSync(history, { withFileTypes: true }).filter(entry => entry.isDirectory()).map(entry => {
  const value: unknown = JSON.parse(fs.readFileSync(path.join(history, entry.name, 'run.json'), 'utf8'));
  validateRunReport(value); return value;
}).sort((a, b) => b.startedAt.localeCompare(a.startedAt));
const rows = rounds.map(round => `<tr><td><a href="${escapeHtml(round.runId)}/run.json">${escapeHtml(round.startedAt)}</a></td><td>${round.verdict}</td><td>${round.selected}</td><td>${round.cases.filter(c => c.boundary === 'live-api').length}</td><td>${round.cases.filter(c => c.boundary === 'mocked-api').length}</td><td><a href="${escapeHtml(round.runId)}/gate-decision.md">Decision</a></td></tr>`).join('');
fs.writeFileSync(path.join(history, 'index.html'), `<!doctype html><html lang="en"><meta charset="utf-8"><title>Execution history</title><style>body{font:16px system-ui;max-width:1000px;margin:3rem auto}td,th{padding:1rem;border:1px solid #ccc}table{border-collapse:collapse}</style><h1>Execution history — ${escapeHtml(project)}</h1><p>Archived rounds are raw execution evidence. Mocked API cases do not prove live integration. Coverage and acceptance remain separate. Reports and copied assets stay ignored by Git; review them before sharing.</p><table><thead><tr><th>Round</th><th>Gate</th><th>Cases</th><th>Live API</th><th>Mocked API</th><th>Evidence</th></tr></thead><tbody>${rows}</tbody></table></html>\n`);
console.log(`Archived ${report.runId}; dashboard: ${path.relative(TEST_ROOT, history)}/index.html`);
