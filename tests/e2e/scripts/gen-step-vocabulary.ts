// Regenerate STEP-VOCABULARY.md from src/steps/**/*.ts.
import * as fs from 'node:fs';
import * as path from 'node:path';
import { ROOT, VOCAB_FILE, parseSteps, renderVocabulary } from './lib/steps.js';

const steps = parseSteps();
fs.writeFileSync(VOCAB_FILE, renderVocabulary(steps), 'utf8');
console.log(
  `✓ ${path.relative(ROOT, VOCAB_FILE)} — ${steps.length} steps from ${
    new Set(steps.map((s) => s.file)).size
  } file(s).`,
);
