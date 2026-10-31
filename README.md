# playwright-testing-workflow

An English-language scaffold for turning business requirements into reviewed, traceable
frontend integration tests with Playwright. Includes agent roles, discoverable skills,
document templates, Storybook previews, API contracts, coverage tools, and a runnable example.

```mermaid
flowchart TD
    A[BRD authoring, review and approval] --> B[UX: journeys and state machines]
    B --> C[Screen specs: components, states and selectors]
    C --> D[SRS and Storybook preview: joint review and approval]
    D --> E[BDD Spec Analyst: charter, decisions and risk map]
    D --> X[API contract design or adoption]
    E --> F[BDD Feature Writer: Gherkin scenarios]
    F --> G[BDD Step Writer: TypeScript steps and Page Objects]
    X --> G
    G --> H[Validate and generate requirement-to-test map and coverage]
    H --> I[BDD Reviewer: coverage, oracles and test implementation]
    I --> J[BDD Runner: preflight and Playwright execution]
    J --> K[Test results: evidence, strict gate and run history]
```

| Diagram stage | Owner / instructions | Artifact or decision |
|---|---|---|
| BRD authoring, review and approval | `bdd-ba`; Step 51 BRD pass | Business objectives, scope, rules and human approval |
| UX | Step 04 | Journeys, states, transitions and recovery |
| Screen specs | `bdd-ba`; Step 05 | Components, state behavior, selector matrix |
| SRS and Storybook preview | `bdd-ba`; Step 51 SRS pass + Step 05a | Stable requirement IDs, stories for screen states, joint approval |
| API contract design or adoption | Step 07 | Approved requests/responses/errors and UI-state mapping; N/A with reason for API-free flows |
| BDD Spec Analyst | `bdd-spec-analyst` | Shared project charter with feature sections; decisions, fixes and risks |
| BDD Feature Writer | `bdd-feature-writer` | Gherkin, TC IDs, acceptance criteria, business oracles and condition references |
| BDD Step Writer | `bdd-step-writer` | TypeScript steps, Page Objects, fixtures and declared live/mocked API boundary |
| Validation and mapping | Local scripts | Source validation, step bindings, requirement-to-test map, condition coverage |
| BDD Reviewer | `bdd-reviewer` | Coverage and expected-result findings; PASS or CHANGES-REQUESTED |
| BDD Runner | `bdd-runner` | Readiness checks, scoped browser execution and actual results |
| Test results | Reporter and `bdd-runner` | Evidence, strict gate, triage and optional local history/dashboard |

Business sources define expected user outcomes. Screen specs define selectors. API contracts
define technical request/response expectations. Storybook demonstrates approved design states.
The application under test is supplied by the adopting project. Application implementation,
technical design documents, and application-code review are outside this workflow.

## Run the example

Requires Node.js 22.12+ and npm. The example uses synthetic data and a local API; no account is needed.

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

`npm test` starts the local request application and API. Scenarios exercise successful submission,
validation, a length boundary, and recovery from a declared API stub. `npm run test:e2e` runs
the correction journey against the live local service. Evidence goes to ignored `tests/e2e/reports/`.

## Preview the design in Storybook

```bash
npm run storybook
```

Open `http://localhost:6006`. The five request-form stories show empty, required-field,
submitting, confirmed, and service-error states. The preview uses fixed synthetic states.
The application tests run against the separate local application and API.

```bash
npm run build-storybook
npm run test:storybook
```

The build produces a static preview; the browser checks verify story rendering and selector
contracts. Storybook supports [static builds](https://storybook.js.org/docs/sharing/publish-storybook)
and [framework-specific configuration](https://storybook.js.org/docs/api/main-config/main-config).
During adoption, keep the host application's Storybook framework adapter.

## Adopt the workflow

1. Use this repository as a template or merge its workflow and harness into an existing project.
2. Fill [project context](docs/PROJECT.md), [test environment binding](docs/ARCHITECTURE.md), and applicable [NFRs](docs/NFR.md).
3. Follow [adoption](docs/ADOPTION.md) and [the feature workflow](.prompts/tasks/feature-workflow/README.md). Existing approved requirements can be retained and reconciled with the design package.
4. Map your Storybook stories, API contracts, and stable requirement IDs to your screen specs and charter.
5. Start the target application, then set `BASE_URL` and `PROJECT` for `npm run test:app`.
6. Review coverage and the selected execution boundary before treating results as acceptance evidence.

## Contents

- [Agents](.claude/agents/README.md), [skills](.claude/skills/README.md), and [repository rules](AGENTS.md)
- [Feature workflow and templates](.prompts/tasks/feature-workflow/README.md), [epic template](.prompts/tasks/epic-template/index.md)
- [Documentation index](docs/README.md), [worked example](docs/example/README.md), [test harness](tests/e2e/README.md)
- [Migration inventory](docs/MIGRATION-INVENTORY.md), [contributing](CONTRIBUTING.md), [evidence policy](SECURITY.md)

Agents are optional AI roles, skills are their procedures, and templates produce project artifacts.
All documentation and tests can be maintained manually. No AI provider or issue tracker is required.
