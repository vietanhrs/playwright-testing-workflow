import { assessGate, type CaseResult } from '../../src/support/gate.js';
export type RunReport = { schema: 'workflow-run/v1'; runId: string; startedAt: string; finishedAt: string;
  project: string; requested: string[] | null; notRun: string[]; selected: number; verdict: string;
  reasons: string[]; cases: CaseResult[]; command: string[] };
export function validateRunReport(value: unknown): asserts value is RunReport {
  const report = value as RunReport;
  if (!report || report.schema !== 'workflow-run/v1' || !/^[A-Za-z0-9_-]+$/.test(report.runId) ||
      !Array.isArray(report.cases) || !Array.isArray(report.reasons) || !Array.isArray(report.notRun) ||
      !Array.isArray(report.command) || !(report.requested === null || Array.isArray(report.requested)) ||
      !Number.isFinite(Date.parse(report.startedAt)) || !Number.isFinite(Date.parse(report.finishedAt)) ||
      report.selected !== report.cases.length || !['PASS', 'FAIL'].includes(report.verdict)) throw new Error('Invalid workflow-run/v1 report');
  for (const item of report.cases) if (typeof item.id !== 'string' || typeof item.title !== 'string' || !Array.isArray(item.tags) || !Array.isArray(item.attempts) ||
      item.attempts.some(a => !Array.isArray(a.errors) || !Array.isArray(a.attachments))) throw new Error('Invalid test case in run report');
  const notRun = report.requested?.filter(id => !report.cases.some(item => item.id === id)) || [];
  if (JSON.stringify([...notRun].sort()) !== JSON.stringify([...report.notRun].sort())) throw new Error('Run report omitted a requested result');
  if (report.verdict === 'PASS' && assessGate('passed', report.cases, report.reasons, report.requested || undefined).verdict !== 'PASS') throw new Error('Run report claims an invalid PASS');
}
export const mask = (value: string) => value.replace(/\bBearer\s+\S+/gi, 'Bearer [redacted]').replace(/\b(token|password|secret|api[_-]?key)\s*[=:]\s*[^\s,;]+/gi, '$1=[redacted]').replace(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g, '[email]');
