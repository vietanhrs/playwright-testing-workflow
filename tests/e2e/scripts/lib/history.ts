import { assertSchema } from './schema.js';
import { assessGate, type CaseResult } from '../../src/support/gate.js';
export type RunReport = { schema: 'workflow-run/v2'; runId: string; startedAt: string; finishedAt: string;
  project: string; requested: string[]; notRun: string[]; selected: number; verdict: 'PASS' | 'FAIL' | 'ERROR';
  reasons: string[]; cases: CaseResult[]; command: string[]; runnerStatus: string; inputHash: string;
  revision: string | null; dirty: boolean | null; target: string };
export function validateRunReport(value: unknown): asserts value is RunReport {
  assertSchema('workflow-run-v2.schema.json', value);
  const report = value as RunReport;
  if (!report || report.schema !== 'workflow-run/v2' || !/^[A-Za-z0-9_-]+$/.test(report.runId) ||
      !/^[a-z0-9][a-z0-9-]*$/.test(report.project) || !/^[a-f0-9]{64}$/.test(report.inputHash) ||
      !Array.isArray(report.cases) || !Array.isArray(report.reasons) || report.reasons.some(r => typeof r !== 'string') || !Array.isArray(report.notRun) ||
      !Array.isArray(report.command) || report.command.some(arg => typeof arg !== 'string') || !Array.isArray(report.requested) || !report.requested.length ||
      new Set(report.requested).size !== report.requested.length || report.requested.some(id => !/^TC-[A-Z0-9]+-\d{3,}[a-z]?$/.test(id)) ||
      !Number.isFinite(Date.parse(report.startedAt)) || !Number.isFinite(Date.parse(report.finishedAt)) || Date.parse(report.finishedAt) < Date.parse(report.startedAt) ||
      report.selected !== report.cases.length || !['PASS', 'FAIL', 'ERROR'].includes(report.verdict) ||
      !['passed', 'failed', 'timedout', 'interrupted'].includes(report.runnerStatus)) throw new Error('Invalid workflow-run/v2 report');
  for (const item of report.cases) if (!item || typeof item.id !== 'string' || typeof item.title !== 'string' || !Array.isArray(item.tags) || !Array.isArray(item.attempts) ||
      item.attempts.some(a => !a || !Number.isInteger(a.retry) || a.retry < 0 || !Array.isArray(a.errors) || !Array.isArray(a.attachments) ||
        !['passed', 'failed', 'timedOut', 'skipped', 'interrupted'].includes(a.status))) throw new Error('Invalid test case in run report');
  if (new Set(report.cases.map(item => item.id)).size !== report.cases.length || report.cases.some(item => !report.requested.includes(item.id))) throw new Error('Duplicate or unexpected result ID');
  const notRun = report.requested.filter(id => !report.cases.some(item => item.id === id && item.attempts.length && !item.attempts.every(attempt => attempt.status === 'skipped')));
  if (JSON.stringify([...notRun].sort()) !== JSON.stringify([...report.notRun].sort())) throw new Error('Run report omitted a requested result');
  const recomputed = assessGate(report.runnerStatus, report.cases, [], report.requested);
  if (report.verdict === 'PASS' && (report.reasons.length || recomputed.verdict !== 'PASS')) throw new Error('Run report claims an invalid PASS');
  if (report.verdict === 'FAIL' && recomputed.verdict === 'ERROR') throw new Error('Invalid evidence cannot be classified as product FAIL');
  if (report.verdict !== 'PASS' && !report.reasons.length) throw new Error('Nonpassing report must explain its verdict');
}
export const mask = (value: string) => value.replace(/\bBearer\s+\S+/gi, 'Bearer [redacted]').replace(/\b(token|password|secret|api[_-]?key)\s*[=:]\s*[^\s,;]+/gi, '$1=[redacted]').replace(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g, '[email]');
