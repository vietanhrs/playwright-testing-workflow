import type { Reporter, FullResult, Suite, TestError } from '@playwright/test/reporter';
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { assessGate, requestedIds, type CaseResult } from './gate.js';
import { persistAttachment } from './evidence.js';
export default class GateReporter implements Reporter {
  private suite?: Suite;
  private errors: string[] = [];
  private startedAt = new Date().toISOString();
  onBegin(_config: unknown, suite: Suite) { this.suite = suite; }
  onError(error: TestError) { this.errors.push(error.message || String(error)); }
  async onEnd(result: FullResult): Promise<{ status: 'passed' | 'failed' }> {
    const dir = path.resolve('reports/gate'); mkdirSync(dir, { recursive: true });
    let attachmentSequence = 0;
    const cases: CaseResult[] = (this.suite?.allTests() || []).map(test => ({
      id: test.title.match(/TC-[A-Z0-9]+-\d{3,}[a-z]?(?![a-z0-9])/i)?.[0] || test.tags.find(t => t.startsWith('@TC-'))?.slice(1) || '',
      title: test.title, outcome: test.outcome(), expectedStatus: test.expectedStatus, tags: test.tags,
      file: path.relative(process.cwd(), test.location.file).split(path.sep).join('/'),
      browser: test.parent.project()?.name,
      boundary: test.tags.includes('@mocked') ? 'mocked-api' : test.tags.includes('@live-api') ? 'live-api' : 'browser-only',
      attempts: test.results.map(attempt => ({ status: attempt.status, retry: attempt.retry,
        errors: attempt.errors.map(e => e.message || String(e)),
        attachments: attempt.attachments.map(a => persistAttachment(a, path.join(dir, 'assets'), ++attachmentSequence)),
      })),
    }));
    let requested: string[] | undefined;
    try { requested = requestedIds(process.env.REQUESTED_TC_IDS); }
    catch (error) { this.errors.push(String(error)); }
    const gate = assessGate(result.status, cases, this.errors, requested);
    const report = { schema: 'workflow-run/v1', runId: this.startedAt.replace(/[:.]/g, '-'),
      startedAt: this.startedAt, finishedAt: new Date().toISOString(), project: process.env.PROJECT || 'example',
      command: process.argv, requested: requested || null,
      notRun: requested?.filter(id => !cases.some(item => item.id === id)) || [],
      ...gate, selected: cases.length, cases };
    writeFileSync(path.join(dir, 'results.json'), JSON.stringify(report, null, 2) + '\n');
    writeFileSync(path.join(dir, 'gate-decision.md'), `# Execution gate: ${gate.verdict}\n\nRun: ${report.runId}\n\nSelected: ${cases.length}\n\n` +
      (gate.reasons.length ? gate.reasons.map(r => `- ${r}`).join('\n') : 'Every selected case passed on its first attempt.') +
      '\n\nScope: ' + (requested ? 'the exact requested TC set' : 'selected tests only') +
      '. See results.json for IDs, attempts, API boundaries, and evidence paths. Coverage review and approval remain separate.\n');
    return { status: gate.verdict === 'PASS' ? 'passed' : 'failed' };
  }
}
