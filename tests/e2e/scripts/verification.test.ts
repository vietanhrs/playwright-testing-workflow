import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { validateCommands, runCommands, commandVerdict, outputTail, type VerificationCommand } from './lib/verification.js';
import { records, validateRecord } from './lib/features.js';
import { buildCoverage } from './lib/coverage.js';
import { hash, inputHash, verifyInputs, type RunManifest } from './lib/provenance.js';
import { verifyResult, verifyExecution, verifyLatest } from './lib/result-verification.js';
import type { RunReport } from './lib/history.js';
function fixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'workflow-verify-'));
  const put = (file: string, text: string) => { const p = path.join(root, file); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, text); };
  return { root, put, close: () => fs.rmSync(root, { recursive: true, force: true }) };
}
const command = (script: string): VerificationCommand => ({ cwd: '.', argv: [process.execPath, '-e', script], timeout_seconds: 5 });
test('minimal Gherkin is sufficient and missing or ambiguous bindings remain gaps', async () => {
  const f = fixture(); try {
    f.put('tests/e2e/features/sample/save.feature', 'Feature: Save\n  @TC-SAVE-001 @fn\n  Scenario: Save valid request\n    Given a valid request\n    When it is submitted\n    Then it is saved\n');
    const all = records(f.root); validateRecord(all[0], f.root);
    assert.equal(buildCoverage(all, 'sample', f.root).gaps, 1);
    f.put('tests/e2e/src/steps/sample/save.steps.ts', "Given('a valid request', async () => {}); When('it is submitted', async () => {}); Then('it is saved', async () => {});");
    assert.equal(buildCoverage(all, 'sample', f.root).covered, 1);
    f.put('tests/e2e/src/steps/sample/duplicate.steps.ts', "Then('it is saved', async () => {});");
    assert.equal(buildCoverage(all, 'sample', f.root).rows[0].steps.at(-1)!.status, 'AMBIGUOUS');
    assert.throws(() => validateRecord({ ...all[0], scenario: { ...all[0].scenario, steps: all[0].scenario.steps.slice(0, 2) } }, f.root), /Then/);
  } finally { f.close(); }
});
test('commands require argv arrays, bounded timeouts, safe paths and direct executables', async () => {
  assert.throws(() => validateCommands([{ ...command(''), argv: 'npm test' }]));
  assert.throws(() => validateCommands([{ ...command(''), cwd: '../outside' }]));
  assert.throws(() => validateCommands([{ ...command(''), timeout_seconds: 0 }]));
  assert.throws(() => validateCommands([{ ...command(''), argv: ['bash', '-c', 'true'] }]));
  assert.throws(() => validateCommands([]));
});
test('command failure preserves exit and skips every remaining command', async () => {
  const f = fixture(); try {
    const result = await runCommands([command('process.exit(7)'), command('process.exit(0)')], f.root);
    assert.deepEqual(result.map(item => [item.outcome, item.exit_code]), [['FAIL', 7], ['SKIPPED', null]]);
    assert.equal(commandVerdict(result), 'FAIL');
    assert.equal(commandVerdict([result[1]]), 'ERROR');
  } finally { f.close(); }
});
test('missing environment file and command timeout are infrastructure ERROR', async () => {
  const f = fixture(); try {
    const missing = await runCommands([{ ...command(''), env_files: ['absent.env'] }, command('')], f.root);
    assert.deepEqual(missing.map(item => item.outcome), ['ERROR', 'SKIPPED']);
    assert.equal(missing[0].exit_code, null);
    const timeout = await runCommands([{ ...command('setInterval(() => {}, 1000)'), timeout_seconds: 1 }], f.root);
    assert.equal(timeout[0].outcome, 'ERROR');
    const marker = path.join(f.root, 'descendant-finished');
    const descendant = `setTimeout(() => require('node:fs').writeFileSync(${JSON.stringify(marker)}, 'orphan'), 1700)`;
    const parent = `require('node:child_process').spawn(process.execPath, ['-e', ${JSON.stringify(descendant)}], { stdio: 'ignore' }); setInterval(() => {}, 1000);`;
    const tree = await runCommands([{ ...command(parent), timeout_seconds: 1 }], f.root);
    assert.equal(tree[0].outcome, 'ERROR');
    await new Promise(resolve => setTimeout(resolve, 1000));
    assert.equal(fs.existsSync(marker), false, 'timed-out descendants must not continue mutating state');

  } finally { f.close(); }
});
test('symlink escapes are rejected and output is redacted before tail truncation', async () => {
  const f = fixture(); const outside = fixture(); try {
    outside.put('private.env', 'VALUE=secret-value');
    fs.symlinkSync(path.join(outside.root, 'private.env'), path.join(f.root, 'linked.env'));
    assert.equal((await runCommands([{ ...command(''), env_files: ['linked.env'] }], f.root))[0].outcome, 'ERROR');
    assert.equal(outputTail('prefix sensitive-value suffix', ['sensitive-value'], 14), 'dacted] suffix');
    f.put('test.env', 'TOKEN=long-secret-value\nCOUNT=4');
    const result = await runCommands([{ ...command('console.log(process.env.TOKEN)'), env_files: ['test.env'] }], f.root);
    assert.equal(result[0].stdout_tail, '[redacted]\n');
  } finally { f.close(); outside.close(); }
});
test('fresh results require matching run identity, source digest, exact scope, and actual exit', async () => {
  const f = fixture(); try {
    f.put('scenario.feature', 'Then the request is saved');
    fs.mkdirSync(path.join(f.root, 'tests/e2e/reports'), { recursive: true });
    const manifest: RunManifest = { schema: 'workflow-run-manifest/v1', runId: 'run-1', startedAt: '2026-01-01T00:00:00Z', project: 'sample', target: 'app', requested: ['TC-SAVE-001'], command: ['test'], verificationCommands: [{ cwd: '.', argv: ['test'], timeout_seconds: 5 }], baseURL: 'http://localhost:3000', inputHash: '', revision: null, dirty: false, inputDirectories: [], inputs: [{ file: 'scenario.feature', sha256: hash('Then the request is saved') }] };
    manifest.inputHash = inputHash(manifest);
    const report: RunReport = { schema: 'workflow-run/v2', runId: manifest.runId, startedAt: manifest.startedAt, finishedAt: '2026-01-01T00:01:00Z', project: 'sample', target: 'app', requested: ['TC-SAVE-001'], notRun: [], selected: 1, verdict: 'PASS', reasons: [], runnerStatus: 'passed', inputHash: manifest.inputHash, revision: null, dirty: false, command: ['test'], cases: [{ id: 'TC-SAVE-001', title: 'Save', tags: [], expectedStatus: 'passed', outcome: 'expected', attempts: [{ retry: 0, status: 'passed', errors: [], attachments: [] }] }] };
    assert.equal(verifyResult(report, manifest, 0, f.root).verdict, 'PASS');
    assert.throws(() => verifyResult({ ...report, command: ['other-test'] }, manifest, 0, f.root), /mismatch/);
    const execution = { schema: 'workflow-execution/v1', runId: manifest.runId, verdict: 'PASS', commands: [{ index: 0, cwd: '.', argv: ['test'], outcome: 'PASS', exit_code: 0, duration_seconds: 1, stdout_tail: '', stderr_tail: '' }] };
    assert.doesNotThrow(() => verifyExecution(execution, manifest));
    for (const [name, value] of Object.entries({ 'run-manifest.json': manifest, 'results.json': report, 'execution.json': execution,
      'verification.json': { schema: 'workflow-verification-result/v1', runId: manifest.runId, verdict: 'PASS', integrityError: null } })) f.put(`tests/e2e/reports/gate/${name}`, JSON.stringify(value));
    assert.equal(verifyLatest(f.root).verdict, 'PASS');
    f.put('tests/e2e/reports/gate/verification.json', JSON.stringify({ schema: 'workflow-verification-result/v1', runId: manifest.runId, verdict: 'ERROR', integrityError: 'Evidence unavailable' }));
    assert.throws(() => verifyLatest(f.root), /verification decision/);

    assert.throws(() => verifyExecution({ ...execution, commands: [{ ...execution.commands[0], argv: ['different-playwright'] }] }, manifest), /frozen plan/);
    assert.throws(() => verifyExecution({ ...execution, commands: [{ ...execution.commands[0], exit_code: 1 }] }, manifest), /contradicts/);

    assert.throws(() => verifyResult({ ...report, runId: 'older-run' }, manifest, 0, f.root), /Stale/);
    assert.throws(() => verifyResult(report, manifest, 1, f.root), /exit status/);
    manifest.inputDirectories = [{ path: 'tests/e2e/features/sample', suffix: '.feature' }];
    manifest.inputHash = inputHash(manifest);
    f.put('tests/e2e/features/sample/new.feature', 'Feature: Added during execution');
    assert.throws(() => verifyInputs(manifest, f.root), /inventory changed/);
    manifest.inputDirectories = []; manifest.inputHash = inputHash(manifest);
    f.put('scenario.feature', 'Then a different outcome occurs');
    assert.throws(() => verifyInputs(manifest, f.root), /inputs changed/);
  } finally { f.close(); }
});
