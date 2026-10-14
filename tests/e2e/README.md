# BDD and Playwright harness

Commands can run here; repository-root scripts forward the common ones. Dependencies are installed
once with `npm ci` at repository root. Install Chromium with `npx playwright install --with-deps chromium`.

| Command | Meaning |
|---|---|
| `npm test` | Local example feature scope |
| `npm run test:e2e` | Example correction journey |
| `npm run test:app` | External app selected by BASE_URL and PROJECT |
| `npm run check` | Types, IDs, source/trace records, vocabulary, example map, bindings |
| `npm run test:unit` | Negative and positive harness/gate tests |
| `npm run gen:vocab` | Regenerate STEP-VOCABULARY.md |
| `npm run gen:tc-map -- <project> <feature-slug>` | Generate scoped map; zero matching scenarios fails |
| `npm run report` | Open browser report |

`PROJECT` selects `features/<project>/`. `TEST_TARGET=app` uses `BASE_URL`; wrapper scripts set
the target. Default test contexts are unauthenticated and isolated. There are no production tags,
accounts, or environment-specific defaults. `@e2e`, `@monkey`, and `@not-implemented` need explicit
include flags. No monkey examples ship; create seeded invariants before enabling that scope.

Features live under `features/<project>/`; steps and Page Objects under matching `src/steps/`
and `src/pages/` folders. Register Page Object fixtures in `src/fixtures/test.ts`.
`playwright-bdd` generates `.features-gen/`; never edit generated specs.

Each scenario needs an oracle path#anchor and an exact source quote, an AC reference, a charter,
a TC ID, a classification, and trace records. The validator checks structure and source existence;
the reviewer must still verify meaning and coverage. Outline rows require distinct tcid values.

Outputs under ignored `reports/`: browser HTML, raw JSON, screenshots, failure traces/videos,
and `gate/results.json` plus `gate/gate-decision.md`. Every completed scenario attaches a final
screenshot; execution failures retain additional evidence. Startup failures may have only an error.

The gate is strict: nonempty selection, first-attempt passes, no skips/expected failures/known-fail
markers. Its scope is only selected cases. Results are a fresh round, not merged retries.
Default retry count is zero. Keep failure evidence before starting a new round if comparing runs.

To use another application, follow [adoption](../../docs/ADOPTION.md). Runtime results do not
replace the [reviewer's coverage check](../../.claude/skills/testing/bdd-reviewer/review-checklist.md).
