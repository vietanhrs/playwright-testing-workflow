# BDD and Playwright harness

Install from the repository root with `npm ci`, then
`npx playwright install --with-deps chromium`. Commands below run from `tests/e2e/` unless noted.

| Command | Meaning |
|---|---|
| `npm test` | Local example functional scenarios; real API plus one labeled contract stub |
| `npm run test:e2e` | Local correction journey against the live API |
| `npm run test:app` | External application selected by BASE_URL and PROJECT |
| `npm run check` | Type checking, IDs, feature/source metadata, vocabulary, example map and bindings |
| `npm run test:unit` | Parser, mapping, coverage, gate, history, YAML and BA validation tests |
| `npm run gen:vocab` | Regenerate STEP-VOCABULARY.md |
| `npm run gen:tc-map -- <project> <feature-slug>` | Generate the map for one shared charter section; empty scope fails |
| `npm run gen:coverage -- <project>` | Generate condition coverage and coverage-review.html; gaps are reported |
| `npm run gen:coverage -- <project> --require-complete` | Also fail when condition coverage has gaps |
| `npm run report:history -- <project>` | Archive the current run/evidence and rebuild its local history page |
| `npm run report` | Open the latest Playwright HTML report |

Root scripts forward common commands. Root `npm run check` additionally validates Markdown
references/frontmatter/inventory, the example BA documents and Storybook TypeScript. Root `npm run build-storybook`
and `npm run test:storybook` build and verify design previews separately from application tests.

## Project and execution scope

`PROJECT` selects `features/<project>/`. `TEST_TARGET=app` uses `BASE_URL`; wrapper scripts set
the target. The example wrapper sets `PROJECT=example` and starts its local application/API.
External applications are started by the adopting project. `.env.example` documents variable
names; configure a host loader or export values rather than assuming automatic `.env` loading.

Fresh unauthenticated browser contexts are the default. `@e2e`, `@monkey`, `@usability`, and
`@not-implemented` require explicit opt-in where configured. `@out-of-scope` is excluded and
must cite its scope decision. A scope exclusion never establishes requirement coverage.
Mocked API cases carry `@mocked`; real API cases carry `@live-api`; neither means every external
dependency has been exercised. Route overrides installed before navigation use `@isolated`.

For an exact TC selection, from repository root:

```bash
REQUESTED_TC_IDS=TC-REQUEST-001,TC-REQUEST-004 npm test
```

Use actual outline row IDs such as `TC-REQUEST-002a`. Supply any required layer opt-in separately.
The wrapper generates the filter; do not also pass `--grep`. Missing, duplicated, unrequested,
skipped or nonpassing results fail the requested-set gate. Without `REQUESTED_TC_IDS`, the gate
applies to the collected selection and rejects zero tests.

## Artifact contracts

Features live under `features/<project>/`; steps and Page Objects use matching `src/steps/`
and `src/pages/` folders. Register fixtures in `src/fixtures/test.ts`. `playwright-bdd` creates
`.features-gen/`; generated specs are not edited or committed.

Each scenario has a TC tag, `@ui` or `@fn`, a source oracle with an exact section quote,
`# ac:`, `# trace:`, `# business:`, and `# business_expected:`. The feature references
`docs/<project>/quality/spec-review/charter.md#<feature-slug>`. Conditions exercised by a
scenario are named in `# srs_ref:`; they must exist in the SRS inventory. UI group tags use
the project taxonomy. Technical API expectations cite the approved contract.

`# trace: req=srs:requests#UC-01 screen=docs/example/features/design/screens/RequestForm.md`
resolves `docs/example/features/srs/requests.md`. Single-document `SRS.md`/`BRD.md` names and
existing epic requirements are also supported; ambiguous sources fail. Explicit HTML anchors,
Markdown heading anchors and stable first-column condition IDs support the English templates.
Coverage counts explicit condition links; the reviewer verifies that assertions actually prove them.

## Results and history

Ignored `reports/` contains Playwright HTML/raw JSON, screenshots, traces/videos, and
`gate/results.json` plus `gate/gate-decision.md`. The result schema is **`workflow-run/v1`**:

- Round: `runId`, timestamps, project, command, requested IDs (or null), `notRun`, verdict, reasons and selected count.
- Cases: TC ID, title, source file, browser, tags, expected status, outcome and attempts.
- Boundary: `live-api`, `mocked-api`, or `browser-only`; a scenario containing a stub is reported as mocked.
- Attempts: actual status, retry count, errors and evidence attachment paths.

The strict gate requires a nonempty scope and every selected case passing on its first attempt.
Skips, flaky retry success, expected failures and active known-fail markers fail the gate.
Results represent one fresh round. A test reviewer still checks coverage and source correctness;
human acceptance remains a separate decision.

Archive a round before another run overwrites its latest evidence. `report:history` validates
the verdict, copies attachments, masks common secret forms in text, and writes
`reports/history/<project>/<run-id>/run.json` and `index.html`. All remain ignored. Masking cannot
guarantee removal of private data from screenshots or traces; review evidence before sharing.
Human bug triage uses [the gate procedure](../../.claude/skills/testing/bdd-runner/gate-and-report.md)
and its templates; the reporter does not invent bug diagnoses.

See [adoption](../../docs/ADOPTION.md), [coverage review](../../.claude/skills/testing/coverage/index.md),
and [review checklist](../../.claude/skills/testing/bdd-reviewer/review-checklist.md).
