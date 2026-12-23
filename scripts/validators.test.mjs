import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { validateFrontmatter } from './lib/metadata.mjs';
import { validateEpicRows } from './lib/epic.mjs';
import { validateWorkflowFlow } from './lib/workflow.mjs';
test('YAML metadata accepts folded multiline descriptions', () => {
  const result = validateFrontmatter('---\nname: test-agent\ndescription: >\n  Review requirements\n  and behavior.\ntools: [Read]\n---\n# Agent\n');
  assert.match(result.description, /Review requirements and behavior/);
});
test('YAML metadata rejects missing descriptions, duplicates and malformed YAML', () => {
  for (const source of ['# Missing\n', '---\nname: sample\n---\n', '---\nname: sample\nname: other\ndescription: Read.\n---\n', '---\nname: [invalid\ndescription: Read.\n---\n']) assert.throws(() => validateFrontmatter(source));
});
test('backtick artifact rows from the epic template enforce approval evidence and dates', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'workflow-epic-'));
  try {
    const template = fs.readFileSync(new URL('../.prompts/tasks/epic-template/index.md', import.meta.url), 'utf8');
    const row = template.split('\n').find(line => line.startsWith('| `tests/e2e/features/{project}/{feature}.test.feature`'));
    assert.ok(row, 'Canonical template row exists');
    const draft = row.replaceAll('{project}', 'sample').replaceAll('{feature}', 'request');
    assert.deepEqual(validateEpicRows(draft, root), []);
    const approved = draft.replace('| todo | |', '| approved | 2026-02-30 |');
    const errors = validateEpicRows(approved, root);
    assert.ok(errors.some(error => error.includes('Invalid approval date')));
    assert.ok(errors.some(error => error.includes('Approved artifact missing')));
    fs.mkdirSync(path.join(root, 'tests/e2e/features/sample'), { recursive: true });
    fs.writeFileSync(path.join(root, 'tests/e2e/features/sample/request.test.feature'), 'Feature: Request');
    assert.deepEqual(validateEpicRows(approved.replace('2026-02-30', '2026-02-28'), root), []);
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
});

test('workflow documentation detects omitted or inconsistent stages', () => {
  const readme = fs.readFileSync(new URL('../README.md', import.meta.url), 'utf8');
  const workflow = fs.readFileSync(new URL('../.prompts/tasks/feature-workflow/README.md', import.meta.url), 'utf8');
  assert.deepEqual(validateWorkflowFlow(readme, workflow), []);
  assert.ok(validateWorkflowFlow(readme, workflow.replace('| 4. Validate bindings and generate scenario-to-test map |', '| 4. Mapping omitted |')).some(error => error.includes('table')));
  assert.ok(validateWorkflowFlow(readme.replace('3. TypeScript steps, fixtures and Page Objects', '3. Unrelated stage'), workflow).some(error => error.includes('README')));
});
