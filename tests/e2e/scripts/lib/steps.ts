// Shared step parser — extracts Given/When/Then definitions from src/steps/**/*.ts.
// Used by gen-step-vocabulary.ts and validate-steps.ts.
import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const STEPS_DIR = path.join(ROOT, 'src', 'steps');
export const VOCAB_FILE = path.join(ROOT, 'STEP-VOCABULARY.md');

export interface StepDef {
  keyword: 'Given' | 'When' | 'Then';
  pattern: string; // the Gherkin step text (Cucumber expression)
  params: string[]; // e.g. ['string', 'int']
  file: string; // repo-relative source file
  line: number;
}

export function listStepFiles(root = ROOT): string[] {
  const stepDir = path.join(root, 'src/steps');
  if (!fs.existsSync(stepDir)) return [];
  const walk = (dir: string): string[] =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
      const p = path.join(dir, d.name);
      if (d.isDirectory()) return walk(p);
      // Skip hook-only registration files (no user-facing steps).
      if (d.name.endsWith('.steps.ts') && !d.name.startsWith('_')) return [p];
      return [];
    });
  return walk(stepDir).sort();
}

const STEP_RE = /\b(Given|When|Then)\(\s*(['"`])((?:\\.|(?!\2).)*)\2/gs;
const PARAM_RE = /\{(\w+)\}/g;

export function parseSteps(root = ROOT): StepDef[] {
  const out: StepDef[] = [];
  for (const file of listStepFiles(root)) {
    const src = fs.readFileSync(file, 'utf8');
    const rel = path.relative(root, file).split(path.sep).join('/');
    let m: RegExpExecArray | null;
    STEP_RE.lastIndex = 0;
    while ((m = STEP_RE.exec(src)) !== null) {
      const keyword = m[1] as StepDef['keyword'];
      const pattern = m[3]!;
      const params = [...pattern.matchAll(PARAM_RE)].map((p) => p[1]!);
      const line = src.slice(0, m.index).split('\n').length;
      out.push({ keyword, pattern, params, file: rel, line });
    }
  }
  return out;
}

/** Deterministic Markdown for STEP-VOCABULARY.md (also used for drift compare). */
export function renderVocabulary(steps: StepDef[]): string {
  const byFile = new Map<string, StepDef[]>();
  for (const s of steps) {
    (byFile.get(s.file) ?? byFile.set(s.file, []).get(s.file)!).push(s);
  }
  const files = [...byFile.keys()].sort();

  const sections = files
    .map((f) => {
      const rows = byFile
        .get(f)!
        .slice()
        .sort((a, b) => a.pattern.localeCompare(b.pattern))
        .map(
          (s) =>
            `| ${s.keyword} | \`${s.pattern}\` | ${s.params.length ? s.params.map((p) => `{${p}}`).join(', ') : '—'} |`,
        )
        .join('\n');
      return `### ${f}\n\n| Kw | Step pattern | Params |\n|----|--------------|--------|\n${rows}`;
    })
    .join('\n\n');

  return `# STEP-VOCABULARY

> GENERATED — do not edit by hand. Run \`npm run gen:vocab\` to regenerate from
> \`src/steps/**/*.ts\`. Feature authors: **only** the steps listed here exist; if a
> scenario needs a step that isn't here, it is BACKLOG — the \`bdd-step-writer\`
> implements it (write-step lifecycle) before the feature can run.

**${steps.length} steps** across **${files.length} file(s)**.

${sections}
`;
}
