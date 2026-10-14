import type { Reporter, FullResult, Suite, TestError } from '@playwright/test/reporter';
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { assessGate, type CaseResult } from './gate.js';
export default class GateReporter implements Reporter {
  private suite?: Suite;
  private errors: string[] = [];
  onBegin(_config: unknown, suite: Suite) { this.suite = suite; }
  onError(error: TestError) { this.errors.push(error.message || String(error)); }
  async onEnd(result: FullResult): Promise<{ status: 'passed' | 'failed' }> {
    const cases: CaseResult[] = (this.suite?.allTests() || []).map(test => ({
      id: test.title.match(/TC-[A-Z0-9]+-\d{3}[a-z]?(?![a-z0-9])/i)?.[0] || test.tags.find(t => t.startsWith('@TC-'))?.slice(1) || '',
      title: test.title, outcome: test.outcome(), expectedStatus: test.expectedStatus, tags: test.tags,
      attempts: test.results.map(attempt => ({ status: attempt.status, retry: attempt.retry,
        errors: attempt.errors.map(e => e.message || String(e)),
        attachments: attempt.attachments.map(a => ({ name: a.name, path: a.path })),
      })),
    }));
    const gate = assessGate(result.status, cases, this.errors);
    const report = { runId: new Date().toISOString(), project: process.env.PROJECT || 'example',
      command: process.argv, ...gate, selected: cases.length, cases };
    const dir = path.resolve('reports/gate'); mkdirSync(dir, { recursive: true });
    writeFileSync(path.join(dir, 'results.json'), JSON.stringify(report, null, 2) + '\n');
    writeFileSync(path.join(dir, 'gate-decision.md'), `# Execution gate: ${gate.verdict}\n\nRun: ${report.runId}\n\nSelected: ${cases.length}\n\n` +
      (gate.reasons.length ? gate.reasons.map(r => `- ${r}`).join('\n') : 'Every selected case passed on its first attempt.') +
      '\n\nScope: selected tests only. See results.json for IDs, attempts, and evidence paths. Coverage review and approval remain separate.\n');
    return { status: gate.verdict === 'PASS' ? 'passed' : 'failed' };
  }
}
