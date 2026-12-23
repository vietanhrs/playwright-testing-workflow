# Gherkin and Playwright harness

The first input is a supplied `.feature` file. To write it from behavior or acceptance notes,
use [the authoring guide](../../docs/GHERKIN-AUTHORING.md). Root `npm run gherkin:check` validates
source inputs before step implementations exist. Its Given/When/Then steps and Examples define
expected behavior. BRD, SRS, UX documents and Storybook are not prerequisites. Existing API
contracts and selector bindings support only the assertions that depend on them.

Install from the repository root with `npm ci` and `npx playwright install --with-deps chromium`.
Commands below run from `tests/e2e/` unless stated otherwise.

| Command | Meaning |
|---|---|
| `npm test` | Five local feature cases; live API plus one labeled contract stub |
| `npm run test:e2e` | Local correction journey against the live API |
| `npm run test:app` | Application supplied through `BASE_URL` and `PROJECT` |
| `npm run check` | Type check, IDs, scenario metadata, step guards, map generation and BDD bindings |
| `npm run test:unit` | Positive/negative parser, contract, gate, provenance, schema and command-runner checks |
| `npm run gen:vocab` | Regenerate `STEP-VOCABULARY.md` |
| `npm run gen:tc-map -- <project> <scope>` | Generate scenario-to-step map; empty scope fails |
| `npm run gen:coverage -- <project> --require-complete` | Report binding gaps and fail on missing/ambiguous steps |
| `npm run verify:result` | Independently verify the latest result, execution plan, provenance and attachments |
| `npm run verify:commands -- <repository-relative-json>` | Run a declared sequence of structured verification commands |
| `npm run report:history -- <project>` | Verify and archive the latest round, then rebuild its local history |
| `npm run report` | Open the latest Playwright HTML report |

Root scripts forward common commands. Root `npm run check` also validates documentation.
`check`, vocabulary/map generation and coverage generation can update tracked generated documents;
run them during authoring. The execution wrapper's prechecks do not regenerate tracked documents.

## Scenario input and binding

Features live in `features/<project>/`; steps and Page Objects use matching `src/steps/` and
`src/pages/` folders. Fixtures live in `src/fixtures/test.ts`. Generated `.features-gen/` specs
are ignored and never edited manually.

After normalization each scenario has one stable `@TC-GROUP-001` tag and exactly one `@ui` or
`@fn`. Scenario Outlines include `<tcid>` in their title and a nonempty `tcid` column with IDs
such as `TC-GROUP-001a`. IDs and parent tags are globally unique. A scenario must contain an
observable Then outcome and must not contain selectors or executable Playwright code.

Optional `# scope: submit-request` groups maps. Otherwise a charter anchor or feature filename
provides the scope. Optional `# charter:` links a review section. Supplemental `# oracle:` quotes
must resolve to their cited Markdown section or a feature's TC-ID outcome. Existing `# trace:`
and `# srs_ref:` metadata is checked if present; it is never required for a new scenario.

`@live-api` and `@mocked` cases cite `# api_contract: <path> operation[s]=<IDs>`.
A mocked response also specifies `response=<status>`, uses `@isolated`, and cannot claim
`@live-api`. Non-OpenAPI contracts use `adapter=manual review=<path#anchor>`.

The map expands outline rows and includes Background steps. Its binding inventory supports
quoted Cucumber expressions with built-in parameter types. Missing or ambiguous bindings are
gaps. Custom expression types or regex registrations require extending this adapter; do not mark
them bound manually. `bddgen` also verifies executable bindings. A binding is not proof that
Page Objects and assertions implement the expected outcome: independent semantic review is required.

## Run scope and preflight

`PROJECT` selects `features/<project>/`. `test:app` requires an already-running application
at `BASE_URL`; the bundled example starts its own local application/API. URLs must use HTTP(S)
and contain no credentials, query or fragment. Export variables through your shell or CI;
`.env.example` is documentation, not an automatic environment loader.

Fresh browser contexts are the default. `@out-of-scope` cases are excluded and require a scope
decision. Journey (`@e2e`), monkey, usability and not-implemented layers require their explicit
opt-in flags. No monkey engine is bundled. Contract stubs prove frontend behavior against that
stub; they do not prove live integration.

From the repository root, select an exact concrete set:

```bash
REQUESTED_TC_IDS=TC-REQUEST-001,TC-REQUEST-002a npm test
```

Supply layer opt-ins separately. Unknown or excluded requested IDs stop preflight. Without an
explicit list the wrapper freezes the full active concrete inventory. It permits only `--headed`
and `--workers=N`; use TC IDs instead of `--grep`. Reporter, configuration, retry and scope
overrides are rejected. The scaffold runs **one browser project per round**; use separate runs
for a browser matrix so TC IDs remain unique within each result.

Before browser execution the wrapper validates scenarios, runs TypeScript and step checks,
and generates runnable BDD specs. Commands use argument arrays without a shell and stop on the
first failure. Remaining commands are recorded as SKIPPED with null exit codes. Timed-out process trees are terminated (process groups on POSIX; `taskkill /T` on Windows). Each command
has a timeout (`WORKFLOW_TIMEOUT_SECONDS`, default 300, range 1–3600).

## Verification commands

See the [command manifest example](../../.prompts/tasks/feature-workflow/assets/verification-commands.example.json)
and [schema](schemas/verification-commands-v1.schema.json). Entries declare `cwd`, `argv`,
`timeout_seconds`, and optional `env_files` / `env`. Paths stay within the repository, including
symlink resolution. Environment files load in order; inline values take precedence. Listed
missing files are ERROR. No shell expansion, interpolation or multiline dotenv is supported.

A started process with a nonzero exit is FAIL; launch failures and command timeouts are ERROR.
Later commands remain SKIPPED. Output is redacted before tail truncation, with at most 64 KiB
per stream in the report. Known environment secrets of at least eight characters and common
credential forms are masked. Captured output is bounded to 16 MiB; exceeding it is ERROR.
This is best-effort masking, not a guarantee that arbitrary secrets or images are safe to share.

## Results, integrity and history

The latest run writes ignored `reports/gate/` files:

| File | Meaning |
|---|---|
| `run-manifest.json` | Run ID, exact TC set, target, commands, source hashes and repository revision |
| `execution.json` | Ordered command facts, outputs, exit codes and skipped stages |
| `results.json` | `workflow-run/v2` cases, attempts, boundaries and machine verdict |
| `gate-decision.md` | Human-readable execution decision |
| `verification.json` | Independently checked final verdict or an integrity/preflight ERROR |

Machine formats are defined in [the run schema](schemas/workflow-run-v2.schema.json),
[manifest schema](schemas/run-manifest-v1.schema.json), and [execution schema](schemas/execution-v1.schema.json).
A bounded JSON Schema validator enforces the keywords these schemas use; semantic checks then
reconcile exact scope, process facts and evidence. Structural validation alone cannot establish PASS.

PASS requires a nonempty exact set, every case passing once with retry zero, no active known-fail,
no skipped/expected-failure cases, a successful process exit and valid evidence. Assertion failures
and flaky retry success are FAIL. Missing/duplicate/unexpected results, skipped execution,
infrastructure problems, stale identities or changed evidence are ERROR. Neither FAIL nor ERROR
passes CI. `notRun` explicitly identifies missing or wholly skipped requested cases.

The input hash freezes source files and the command plan at run start. It is not an automated
business approval or reviewer attestation. Review the recorded revision and any dirty changes;
review acceptance remains a separate artifact. `verify:result` rechecks source content, the exact
ordered execution plan, report identity, counts, exit consistency and attachment hashes.

Every wrapper attempt, including a preflight ERROR, snapshots its machine evidence under `reports/rounds/<run-id>/`.
Screenshots, traces and other attachments are copied into that round's `assets/` before later runs
can overwrite the latest Playwright output. HTML reports are latest-run views. Archive the current
round with `report:history` before changing inputs; it refuses stale or contradictory evidence and
copies attachments into `reports/history/<project>/<run-id>/`. Existing archives keep their original
run identity and input hash. Existing v1 or unreadable archives are preserved and labeled LEGACY / UNVERIFIED rather than promoted to a current PASS. New archives are staged atomically to avoid partial directories blocking retries. All execution evidence remains ignored by Git.

A startup error can prevent `results.json` from existing. Use the fresh preflight/execution
ERROR, never a prior result. Independent triage distinguishes product failures, test defects,
environment problems and unresolved expectations. See [the gate procedure](../../.claude/skills/testing/bdd-runner/gate-and-report.md)
and [adoption](../../docs/ADOPTION.md).
