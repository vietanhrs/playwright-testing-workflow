import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { validateFrontmatter } from './lib/metadata.mjs';
import { validateBa } from '../.claude/skills/ba-doc-standard/scripts/validate-ba.mjs';
import { validateEpicRows } from './lib/epic.mjs';
test('YAML metadata accepts folded multiline descriptions', () => {
  const result = validateFrontmatter('---\nname: test-agent\ndescription: >\n  Review requirements\n  and behavior.\ntools: [Read]\n---\n# Agent\n');
  assert.match(result.description, /Review requirements and behavior/);
});
test('YAML metadata rejects missing descriptions, duplicates and malformed YAML', () => {
  for (const source of ['# Missing\n', '---\nname: sample\n---\n', '---\nname: sample\nname: other\ndescription: Read.\n---\n', '---\nname: [invalid\ndescription: Read.\n---\n']) assert.throws(() => validateFrontmatter(source));
});
test('BA validation catches nonexistent objective links and incomplete field specifications', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'workflow-ba-'));
  const put = (file, text) => { const target = path.join(root, file); fs.mkdirSync(path.dirname(target), { recursive: true }); fs.writeFileSync(target, text); };
  try {
    put('docs/sample/features/brd/BRD.md', '# Business\n- Version: 1\n- Status: draft\n| Objective | Outcome |\n| BO-01 | Save requests |\n');
    const srs = '# Requirements\n- Version: 1\n- Status: draft\n### UC-01 — Save\n| Attribute | Value |\n| Actor | User |\n| Objective | BO-01 |\n| Preconditions | Open form |\n| Postconditions | Saved |\n| Source | Approved BRD |\n| Interface | Request form |\n**Main flow**\n| UC-01-MAIN-S1 | Submit | Saved |\n**Alternative flows**\nN/A — no alternatives\n**Exception flows**\nN/A — no exceptions\n**Field specifications**\n| UC-01-F-TITLE | Title | text | yes | 1–80 characters | none | error |\n';
    put('docs/sample/features/srs/SRS.md', srs);
    assert.deepEqual(validateBa('sample', root), []);
    put('docs/sample/features/srs/SRS.md', srs.replace('BO-01', 'BO-99').replace('| 1–80 characters |', '| |'));
    const errors = validateBa('sample', root);
    assert.ok(errors.some(error => error.includes('undefined objective BO-99')));
    assert.ok(errors.some(error => error.includes('seven nonempty')));
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
});
test('backtick artifact rows from the epic template enforce approval evidence and dates', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'workflow-epic-'));
  try {
    const template = fs.readFileSync(new URL('../.prompts/tasks/epic-template/index.md', import.meta.url), 'utf8');
    const row = template.split('\n').find(line => line.startsWith('| `docs/{project}/features/brd/BRD.md`'));
    assert.ok(row, 'Canonical template row exists');
    const draft = row.replaceAll('{project}', 'sample');
    assert.deepEqual(validateEpicRows(draft, root), []);
    const approved = draft.replace('| todo | |', '| approved | 2026-02-30 |');
    const errors = validateEpicRows(approved, root);
    assert.ok(errors.some(error => error.includes('Invalid approval date')));
    assert.ok(errors.some(error => error.includes('Approved artifact missing')));
    fs.mkdirSync(path.join(root, 'docs/sample/features/brd'), { recursive: true });
    fs.writeFileSync(path.join(root, 'docs/sample/features/brd/BRD.md'), '# Business requirements');
    assert.deepEqual(validateEpicRows(approved.replace('2026-02-30', '2026-02-28'), root), []);
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
});
