import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { records, resolveDocument, featureRecords, validateRecord, traceRows, sectionText, conditionInventory } from './lib/features.js';
import { buildCoverage } from './lib/coverage.js';
import { assessGate, requestedIds, type CaseResult } from '../src/support/gate.js';
import { tagPattern } from '../src/support/tags.js';
import { validateRunReport } from './lib/history.js';
import { persistAttachment } from '../src/support/evidence.js';

function fixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'workflow-contract-'));
  const put = (file: string, text: string) => { const p = path.join(root, file); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, text); };
  put('docs/sample/features/srs/requests.md', '# Requirements\n\n<a id="uc-01"></a>\n### UC-01 — Submit\n\nA valid request is saved.\n\n| ID | Rule |\n|---|---|\n| UC-01-MAIN-S1 | Save valid request |\n| UC-01-E1 | Reject missing title |\n\n### Unrelated\nAn unrelated quotation.\n');
  put('docs/sample/quality/spec-review/charter.md', '# Charter\n\n## Submit request\nScope.\n');
  put('docs/sample/features/design/screens/form.md', '# Form\n');
  put('docs/sample/contracts/openapi.yaml', 'openapi: 3.1.0\npaths:\n  /requests:\n    post:\n      operationId: createRequest\n      responses:\n        "503":\n          description: Service unavailable\n');
  put('tests/e2e/src/steps/sample/test.steps.ts', `Given('a valid request', async () => {}); When('it is submitted', async () => {}); Then('the request is saved', async () => {});`);
  put('tests/e2e/features/sample/submit.test.feature', '# charter: docs/sample/quality/spec-review/charter.md#submit-request\nFeature: Requests\n\n  # ac: AC-01\n  # business: Submit a valid request.\n  # business_expected: The request is saved.\n  # oracle: docs/sample/features/srs/requests.md#uc-01 ("A valid request is saved.")\n  # trace: req=srs:requests#UC-01 screen=docs/sample/features/design/screens/form.md\n  # srs_ref: UC-01-MAIN-S1\n  @TC-REQUEST-1000 @ui\n  Scenario: Save request\n    Given a valid request\n    When it is submitted\n    Then the request is saved\n');
  return { root, put, close: () => fs.rmSync(root, { recursive: true, force: true }) };
}
test('layered documents and shared anchored charter resolve with 4-digit IDs', () => {
  const f = fixture(); try {
    const all = records(f.root); validateRecord(all[0], f.root);
    assert.equal(featureRecords(all, 'sample', 'submit-request').length, 1);
    assert.equal(traceRows(all[0], f.root)[0].id, 'TC-REQUEST-1000');
    assert.throws(() => featureRecords(all, 'sample', 'missing'), /No scenarios/);
  } finally { f.close(); }
});
test('ambiguous canonical filenames fail instead of choosing a source', () => {
  const f = fixture(); try {
    f.put('docs/sample/features/srs/Requests.md', '# Duplicate');
    assert.throws(() => resolveDocument('sample', 'srs', 'requests', f.root), /found 2/);
  } finally { f.close(); }
});
test('legacy epic documents still resolve by exact epic slug', () => {
  const f = fixture(); try {
    f.put('docs/sample/epics/v1/51-radd/outputs/SRS.md', '# UC-01');
    assert.match(resolveDocument('sample', 'srs', 'v1', f.root), /epics/);
  } finally { f.close(); }
});
test('a quote elsewhere in a document does not validate a cited section', () => {
  const f = fixture(); try {
    const r = records(f.root)[0];
    assert.throws(() => validateRecord({ ...r, comments: r.comments.map(c => c.startsWith('# oracle:') ? c.replace('A valid request is saved.', 'An unrelated quotation.') : c) }, f.root), /cited section/);
  } finally { f.close(); }
});
test('optional upstream references still fail when fabricated', () => {
  const f = fixture(); try {
    const r = records(f.root)[0];
    assert.throws(() => validateRecord({ ...r, comments: r.comments.map(c => c.startsWith('# srs_ref:') ? '# srs_ref: UC-01-E9' : c) }, f.root), /undefined SRS/);
    assert.doesNotThrow(() => validateRecord({ ...r, comments: r.comments.filter(c => !c.startsWith('# business:')) }, f.root));
  } finally { f.close(); }
});
test('coverage preserves gaps and does not count excluded scenarios', () => {
  const f = fixture(); try {
    const all = records(f.root);
    assert.deepEqual([buildCoverage(all, 'sample', f.root).covered, buildCoverage(all, 'sample', f.root).gaps], [1, 0]);
    const excluded = { ...all[0], tags: [...all[0].tags, '@out-of-scope'], comments: [...all[0].comments, '# scope-decision: approved by reviewer in scope.md'] };
    assert.equal(buildCoverage([excluded], 'sample', f.root).covered, 0);
  } finally { f.close(); }
});
test('mentions are not condition definitions', () => {
  const f = fixture(); try {
    fs.appendFileSync(path.join(f.root, 'docs/sample/features/srs/requests.md'), '\nDiscuss UC-01-E8 later.\n');
    assert.equal(conditionInventory('sample', f.root).has('UC-01-E8'), false);
    assert.throws(() => sectionText('# Title\n', 'missing'), /Unresolved anchor/);
  } finally { f.close(); }
});
test('mocked API cases cannot claim live integration or share state', () => {
  const f = fixture(); try {
    const r = records(f.root)[0];
    assert.throws(() => validateRecord({ ...r, tags: [...r.tags, '@mocked'] }, f.root), /mocked API/);
    assert.throws(() => validateRecord({ ...r, tags: [...r.tags, '@mocked', '@isolated', '@live-api'] }, f.root), /mocked API/);
    assert.doesNotThrow(() => validateRecord({ ...r, tags: [...r.tags, '@mocked', '@isolated'], comments: [...r.comments, '# api_contract: docs/sample/contracts/openapi.yaml operation=createRequest response=503'] }, f.root));
  } finally { f.close(); }
});
test('API boundaries reject missing operations and undocumented mock responses', () => {
  const f = fixture(); try {
    const r = records(f.root)[0];
    const api = { ...r, tags: [...r.tags, '@live-api'] };
    assert.throws(() => validateRecord(api, f.root), /api_contract/);
    assert.throws(() => validateRecord({ ...api, comments: [...r.comments, '# api_contract: docs/sample/contracts/openapi.yaml operation=missing'] }, f.root), /undefined API operation/);
    assert.throws(() => validateRecord({ ...r, tags: [...r.tags, '@mocked', '@isolated'], comments: [...r.comments, '# api_contract: docs/sample/contracts/openapi.yaml operation=createRequest response=401'] }, f.root), /undefined API response/);
    f.put('docs/sample/contracts/schema.graphql', 'type Query { request: String }');
    assert.doesNotThrow(() => validateRecord({ ...api, comments: [...r.comments, '# api_contract: docs/sample/contracts/schema.graphql adapter=manual review=docs/sample/quality/spec-review/charter.md#submit-request'] }, f.root));
    assert.throws(() => validateRecord({ ...api, comments: [...r.comments, '# api_contract: docs/sample/contracts/schema.graphql adapter=manual review=docs/sample/quality/spec-review/charter.md#missing'] }, f.root), /Unresolved anchor/);
  } finally { f.close(); }
});
const passing: CaseResult = { id: 'TC-X-1000', title: 'Example', outcome: 'expected', expectedStatus: 'passed', tags: [], attempts: [{ status: 'passed', retry: 0, errors: [], attachments: [] }] };
test('requested scope cannot pass when one ID is filtered out or an extra runs', () => {
  assert.equal(assessGate('passed', [passing], [], ['TC-X-1000', 'TC-X-1001']).verdict, 'ERROR');
  assert.equal(assessGate('passed', [passing], [], ['TC-X-1001']).verdict, 'ERROR');
  assert.equal(assessGate('passed', [passing, passing]).verdict, 'ERROR');
  assert.equal(assessGate('passed', [passing], [], ['TC-X-1000']).verdict, 'PASS');
});
test('requested ID syntax rejects empty and duplicate scopes', () => {
  assert.throws(() => requestedIds(''));
  assert.throws(() => requestedIds('TC-X-1000,TC-X-1000'));
  assert.deepEqual(requestedIds('@TC-X-1000 TC-X-1001a'), ['TC-X-1000', 'TC-X-1001a']);
});
test('excluded tags match tokens, not longer names or domain-like text', () => {
  const re = tagPattern(['@monkey', '@out-of-scope'])!;
  assert.equal(re.test('Scenario @monkey'), true);
  assert.equal(re.test('Scenario @out-of-scope '), true);
  assert.equal(re.test('Scenario @monkey-help @monkey.example'), false);
});
test('history rejects forged passes and incompatible report schemas', () => {
  const report = { schema: 'workflow-run/v2', runId: 'round-1', startedAt: '2026-01-01T00:00:00Z', finishedAt: '2026-01-01T00:01:00Z', project: 'sample', requested: ['TC-X-1000'], notRun: [], selected: 1, verdict: 'PASS', reasons: [], cases: [passing], command: ['test'], inputHash: 'a'.repeat(64), runnerStatus: 'passed', revision: null, dirty: false, target: 'example' };
  assert.doesNotThrow(() => validateRunReport(report));
  assert.throws(() => validateRunReport({ ...report, requested: ['TC-X-1001'] }), /unexpected/);
  assert.throws(() => validateRunReport({ ...report, cases: [], selected: 0, notRun: ['TC-X-1000'] }), /invalid PASS/);
  assert.throws(() => validateRunReport({ ...report, schema: 'qa-report/v1' }), /Invalid/);
});
test('buffered browser screenshots become durable evidence paths', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'workflow-evidence-'));
  try {
    const body = Buffer.from('image bytes from browser');
    const result = persistAttachment({ name: 'final-state', body, contentType: 'image/png' }, dir, 1);
    assert.ok(result.path);
    assert.deepEqual(fs.readFileSync(result.path), body);
    assert.equal(path.extname(result.path), '.png');
    const original = path.join(dir, 'existing.zip'); fs.writeFileSync(original, body);
    const copied = persistAttachment({ name: 'trace', path: original }, dir, 2);
    assert.notEqual(copied.path, original); assert.deepEqual(fs.readFileSync(copied.path!), body);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
