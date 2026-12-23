# playwright-testing-workflow

A generic English scaffold that turns **existing Gherkin scenarios into reviewed Playwright
e2e automation and verified test results**. It includes five agent roles, testing skills,
templates, executable guardrails, scenario-to-test mapping, and a runnable application example.
Need to create those first scenarios? Start with [Gherkin authoring](docs/GHERKIN-AUTHORING.md).

```mermaid
flowchart TD
    P["Optional input preparation: author Gherkin from supplied behavior"] --> A
    A["1. Gherkin intake and scope"] --> B["2. Scenario validation and normalization"]
    B --> C["3. TypeScript steps, fixtures and Page Objects"]
    C --> D["4. Validate bindings and generate scenario-to-test map"]
    D --> E["5. Independent BDD review"]
    E -->|PASS at reviewed revision| F["6. Preflight and scoped Playwright execution"]
    E -->|Implementation changes| C
    E -->|Scenario normalization| B
    E -->|Unresolved intent| A
    F --> G["7. Verify result, evidence and gate report"]
    G -->|Test defect| C
    G -->|Environment or data blocker| F
    G -->|Scenario ambiguity| A
    X["Supporting inputs: existing API and selector contracts"] -.-> A
    X -.-> C
    X -.-> E
```

The [workflow stage table](.prompts/tasks/feature-workflow/README.md) uses these exact seven
stages and identifies every owner, artifact and verification gate. Gherkin is the first input.
Existing API/selector contracts support implementation where needed. Creating BRD/SRS, UX,
screen designs, Storybook, API designs, or application code is outside the workflow.

## Verification by step

| Step | Code/script verification | AI verification | Human verification |
|---|---|---|---|
| Optional Gherkin authoring | [Check IDs](tests/e2e/scripts/validate-tcid.ts) and [validate features](tests/e2e/scripts/validate-feature.ts) before step definitions exist. | Compare scenarios and Examples with the original behavior notes. | Resolve unclear or conflicting expectations. |
| 1. Gherkin intake and scope | [Inventory scenarios and Examples rows](tests/e2e/scripts/lib/features.ts) and [detect duplicate IDs](tests/e2e/scripts/validate-tcid.ts). | Compare the inventory with requested cases, roles and dependencies. | Clarify scope or exclusions when needed. |
| 2. Scenario validation and normalization | [Validate Gherkin](tests/e2e/scripts/validate-feature.ts) against [tag, outcome and contract rules](tests/e2e/scripts/lib/features.ts). | Check that normalization preserves actors, data, branches and expected outcomes. | Decide unresolved behavior or contract conflicts. |
| 3. TypeScript steps, fixtures and Page Objects | [Type-check the suite](tests/e2e/package.json) and [scan step definitions](tests/e2e/scripts/validate-steps.ts) for duplicates, fixed waits, skips and suppressed assertions. | Inspect assertions, locators, fixture isolation and mock fidelity. | Review implementation when needed. |
| 4. Validate bindings and generate scenario-to-test map | [Map steps to cases](tests/e2e/scripts/gen-tc-map.ts) and [fail on binding gaps](tests/e2e/scripts/gen-coverage.ts) with `--require-complete`. | Reconcile the map with requested cases and check what each binding actually proves. | Review coverage gaps or disputed exclusions. |
| 5. Independent BDD review | Rerun [static checks and BDD generation](tests/e2e/package.json) and [check binding coverage](tests/e2e/scripts/lib/coverage.ts). | An independent reviewer compares each Then with its assertion and records PASS, CHANGES-REQUESTED or BLOCKED. | Can perform the independent review or resolve disputed findings. |
| 6. Preflight and scoped Playwright execution | [Check target and select cases](tests/e2e/scripts/run.ts), [freeze run inputs](tests/e2e/scripts/lib/provenance.ts) and [enforce timeouts and fail-fast execution](tests/e2e/scripts/lib/verification.ts). | Confirm review still applies, check roles and data, and verify live or mocked dependencies. | Resolve access or environment blockers when needed. |
| 7. Verify result, evidence and gate report | [Evaluate attempts and scope](tests/e2e/src/support/gate.ts), [verify results](tests/e2e/scripts/verify-result.ts) and [reconcile commands, exit codes and evidence](tests/e2e/scripts/lib/result-verification.ts). | Classify failures and explain what ran, what failed and what remains untested. | Resolve disputed findings or decide follow-up actions. |

**Step 5 is a procedural gate.** The workflow requires an independent review PASS before
execution. The [runner](tests/e2e/scripts/run.ts) can start without reading the review report.
Its input checks begin at run start. A reviewer must confirm that the selected scenarios and
test code still match the reviewed revision.

## Run the example

Requires Node.js 22.12+ and npm. The local sample uses synthetic data and needs no account.

```bash
npm ci
npx playwright install --with-deps chromium
npm run check
npm run test:unit
npm test
npm run test:e2e
npm run coverage -- example
npm run report:history -- example
```

`npm test` exercises the local request application and API. `npm run test:e2e` runs its correction
journey. The outage scenario declares a contract-backed stub; other service interactions use
the local API. Reports live under ignored `tests/e2e/reports/`. See the
[harness guide](tests/e2e/README.md) for scope filters and report-verification commands.

## Adopt

1. Read [adoption](docs/ADOPTION.md), then bind the target in [project context](docs/PROJECT.md)
   and [environment context](docs/ARCHITECTURE.md).
2. Supply `.feature` files, or [author the first inputs](docs/GHERKIN-AUTHORING.md) from known behavior.
   Validate their format with `npm run gherkin:check` before implementing steps.
3. Follow the seven stages, implementing steps and Page Objects for the existing application.
4. Run the declared scope and verify results before reporting acceptance.

A scenario-to-test map measures binding coverage. It is not proof of executed or correct
behavior. A strict gate cannot pass missing, skipped, interrupted, failing or retried tests.
See [verification mechanics](docs/VERIFICATION.md) for automated checks and reviewer duties.

## Contents

- [Agents](.claude/agents/README.md), [skills](.claude/skills/README.md), [global rules](AGENTS.md)
- [Workflow and templates](.prompts/tasks/feature-workflow/README.md), [epic template](.prompts/tasks/epic-template/index.md)
- [Documentation](docs/README.md), [worked example](docs/example/README.md), [test harness](tests/e2e/README.md)
- [Migration inventory and source limits](docs/MIGRATION-INVENTORY.md), [contributing](CONTRIBUTING.md), [evidence policy](SECURITY.md)

Agents are optional AI roles; skills are their procedures; templates produce project artifacts.
No AI provider, tracker, external QC repository, or design-preview server is required.
