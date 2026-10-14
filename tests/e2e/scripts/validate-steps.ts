/**
 * validate-steps — the steps-unit MECHANICAL GATE (Cat 1–4, lightweight adaptation
 * of the step vocabulary method, no Vitest). Runs over the step files and fails on:
 *
 *  Cat 1 · Contract
 *   - no-duplicate-patterns : two steps must not share the same Gherkin pattern.
 *   - vocab-parity          : STEP-VOCABULARY.md matches the current steps (no drift).
 *  Cat 2 · Selectors  (best-effort, warns)
 *   - prefer role/label/testid over `text=`/CSS-class/XPath locators.
 *  Cat 3 · Determinism
 *   - no waitForTimeout / setTimeout in steps.
 *   - no hardcoded http(s):// literal (URLs come from env/baseURL).
 *  Cat 4 · no-fake-pass
 *   - no `.catch(` wrapping an expect (swallowed assertion).
 *   - no `.only(` / `.skip(`.
 *
 * Cat 5 (per-step semantic) is NOT here — that oracle is the real test run
 * (`npm test` / `test:*`), uncorrelated with whoever authored the step.
 */
import * as fs from 'node:fs';
import { ROOT, VOCAB_FILE, listStepFiles, parseSteps, renderVocabulary } from './lib/steps.js';
import * as path from 'node:path';

const errors: string[] = [];
const warnings: string[] = [];
const rel = (f: string) => path.relative(ROOT, f).split(path.sep).join('/');

// ── Cat 1: contract ────────────────────────────────────────────────────────
const steps = parseSteps();

const seen = new Map<string, string>();
for (const s of steps) {
  const key = `${s.pattern}`;
  if (seen.has(key)) {
    errors.push(
      `[dup-pattern] "${s.pattern}" defined twice (${s.file}:${s.line} and ${seen.get(key)}) — Cucumber ambiguity`,
    );
  } else {
    seen.set(key, `${s.file}:${s.line}`);
  }
}

// vocab drift: regenerate in memory, compare to committed file.
const fresh = renderVocabulary(steps);
const committed = fs.existsSync(VOCAB_FILE) ? fs.readFileSync(VOCAB_FILE, 'utf8') : '';
if (fresh !== committed) {
  errors.push(
    `[vocab-drift] STEP-VOCABULARY.md is out of date — run \`npm run gen:vocab\` and commit it`,
  );
}

// ── Cat 2–4: per-line anti-pattern scan ────────────────────────────────────
for (const file of listStepFiles()) {
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  lines.forEach((raw, i) => {
    const line = raw.trim();
    const at = `${rel(file)}:${i + 1}`;
    if (line.startsWith('//') || line.startsWith('*')) return; // skip comments

    // Cat 4 — no-fake-pass
    if (/expect\(.*\)\s*\.\s*catch\(|\.catch\(\s*\)\s*;?\s*\/\/.*expect/i.test(line) || /expect\([^)]*\)[^;]*\.catch\(/.test(line))
      errors.push(`[no-fake-pass] ${at} — .catch() wrapping expect() swallows the assertion`);
    if (/\.(only|skip)\s*\(/.test(line))
      errors.push(`[no-fake-pass] ${at} — .only/.skip is forbidden in committed steps`);

    // Cat 3 — determinism
    if (/waitForTimeout\s*\(|(^|[^.\w])setTimeout\s*\(/.test(line))
      errors.push(`[determinism] ${at} — waitForTimeout/setTimeout is non-deterministic; use web-first assertions`);
    if (/['"`]https?:\/\//.test(line))
      errors.push(`[determinism] ${at} — hardcoded URL literal; read it from env/baseURL`);

    // Cat 2 — selectors (warn only; role/label/testid preferred)
    if (/\.locator\(\s*['"`]text=/.test(line))
      warnings.push(`[selector] ${at} — text= locator is brittle; prefer getByRole/getByLabel/getByTestId`);
  });
}

// ── report ──────────────────────────────────────────────────────────────────
for (const w of warnings) console.warn('⚠ ' + w);
if (errors.length) {
  console.error(`\n✗ validate:steps — ${errors.length} blocker(s):`);
  for (const e of errors) console.error('  - ' + e);
  process.exit(1);
}
console.log(
  `✓ validate:steps — ${steps.length} steps, no duplicates, vocab in sync, no anti-patterns` +
    (warnings.length ? ` (${warnings.length} warning(s))` : ''),
);
