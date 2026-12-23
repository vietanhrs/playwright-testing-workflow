# Verification and guardrails

The workflow starts with supplied Gherkin. Each stage has a structural check, a semantic
responsibility, or both. The [diagram and table](../.prompts/tasks/feature-workflow/README.md)
use these same seven stages.

| Stage | Executable mechanics | Review responsibility / failure route |
|---|---|---|
| 1. Intake | Parse source inventory and preserve selected IDs | Confirm scope, environment and dependency boundary; ambiguous outcomes go to scenario owner |
| 2. Scenario validation | Gherkin parse, unique IDs and Outline IDs, tags, optional reference/API checks | Preserve Given/When/Then semantics; do not invent expected outcomes |
| 3. Step implementation | TypeScript and step-expression checks | Real falsifiable assertions, stable locators, isolated fixtures and faithful mocks |
| 4. Validation and mapping | BDD generation, unambiguous bindings, scenario-to-test map and binding coverage | Distinguish a bound step from a meaningful assertion or an executed case |
| 5. Independent review | Re-run static checks without silently changing review inputs | Fresh reviewer checks exact scenario/code/contract revisions; fixes require delta review |
| 6. Preflight and execution | Nonempty exact TC scope, environment checks, structured argv, timeout, fail-fast execution, fresh run identity | Verify readiness, accounts, data and authorization for target; report blockers rather than weakening tests |
| 7. Result verification | Scope/count/status reconciliation, process-exit check, input/artifact fingerprints and immutable run evidence | Explain boundary, unrun scope, defect classification and next owner; retain earlier attempts |

## First-input authoring checks

The optional [authoring procedure](GHERKIN-AUTHORING.md) produces Gherkin before stage 1.
`npm run gherkin:check` runs source-only validators without needing step definitions or a browser.
Scripts check structure and references; AI review checks fidelity to supplied behavior. A human
resolves missing/conflicting intent or performs the review directly. No script proves semantic
correctness, and clear supplied behavior does not need an additional blanket human sign-off.

## Commands

```bash
npm run check
npm run test:unit
npm test
npm run verify:result
npm run test:e2e
npm run verify:result
npm run coverage -- example
npm run report:history -- example
npm run verify:commands -- .prompts/tasks/feature-workflow/assets/verification-commands.example.json
```

CI pins Ubuntu 24.04 to match the bundled Playwright version. Upgrade the browser dependency
and runner image together rather than relying on a moving `ubuntu-latest` image.

Use `REQUESTED_TC_IDS=TC-REQUEST-001,TC-REQUEST-005 npm test` for an explicit sample subset.
The runner freezes the requested set; absent or excluded IDs block the run. Scope layers need
the documented opt-in flags. Only supported wrapper options are accepted, so an override cannot
silently disable the canonical reporter or bypass selection. See [runtime details](../tests/e2e/README.md).

The structured-command manifest contains a `verification_commands` array of objects with
`cwd`, `argv`, and `timeout_seconds`, plus supported environment inputs. Commands run without
a shell, in declared order. Failure prevents subsequent commands from running and records them
as skipped with no exit code. Missing inputs, timeout and launch errors stay distinguishable
from an assertion failure. Logs are redacted before their retained tail is truncated.
This command runner checks the declared commands; it is not itself proof of browser execution.

## Report integrity and strict verdict

The browser wrapper produces a fresh run manifest and `workflow-run/v2` result. The separate
verifier checks current input identity, result identity, scope, counts, statuses, execution
exit and available artifact checksums. Canonical JSON is validated semantically rather than
trusting a `verdict` string. Stale, contradictory or malformed evidence is ERROR.

A strict PASS needs a nonempty selected set and every selected execution to pass on its first
attempt. Failures, skips, interruption, missing/unexpected cases, retries and flaky results cannot
be hidden by aggregate counts. Known-failure labels remain visible and do not grant an exception.
A legitimate failing run and an invalid result document are different outcomes.

Runtime fingerprints protect execution inputs and artifacts. They do not certify that a human
or independent agent reviewed those inputs. The reviewer separately records exact revisions;
the runner checks that review remains applicable before executing. No cryptographic signature,
external attestation, business approval or deployment authorization is implied. Local input
fingerprints also do not attest a remotely deployed application build; record its identity when
available and otherwise report it as unknown.

## Evidence and triage

The canonical latest run lives in `tests/e2e/reports/gate/`; run-specific copies and artifact
references preserve attempts under `reports/rounds/`. Optional history records actual verified
runs. Generated evidence is ignored. Follow [security and retention guidance](../SECURITY.md).

Classify each failure before assigning ownership: scenario uncertainty, test implementation,
environment/data preparation, or reproduced application behavior. A confirmed bug needs the
expected source, actual result and reproduction evidence; general UX heuristics only suggest
questions. Never derive the expected value from the application response being tested.

[Operating rules](../.claude/skills/testing/_shared/agent-operating-rules.md),
[oracle checks](../.claude/skills/testing/_shared/oracle-source.md),
[no-fake-pass](../.claude/skills/testing/_shared/no-fake-pass.md),
[no-fake-finding](../.claude/skills/testing/_shared/no-fake-finding.md), and
[blocked-result format](../.claude/skills/testing/_shared/stop-format.md) apply throughout.

## Source adaptation limits

These mechanics adapt the available source's shared testing rules, standalone validation,
structured QC runner and deterministic acceptance-result checks. Broader delivery controls,
provider routing, private telemetry and tracker automation are excluded. Some upstream QC
implementations are unavailable in the supplied snapshot; see the [migration record](MIGRATION-INVENTORY.md).
