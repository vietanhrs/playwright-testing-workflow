# playwright-testing-workflow

A reusable, English-language workflow for turning web application requirements into
traceable Playwright browser tests. Includes AI agent instructions, skills, templates,
epic workspaces, validation tools, and a local runnable example.

```mermaid
flowchart TD
    A[BRD / SRS] --> B[UX specs: journeys and state machines]
    B --> C[Screen specs: components and selector contracts]
    C --> D[Design mockups: HTML or Storybook]
    D --> E[Test charter: acceptance criteria and spec gaps]
    E --> F[Gherkin scenarios]
    F --> G[TypeScript steps and Page Objects]
    G --> H[Validation and requirement-to-test map]
    H --> I[Coverage and expected-result review]
    I --> J[Playwright execution]
    J --> K[Evidence and gate reports]
```

| Stage | Instructions / agent | Output |
|---|---|---|
| BRD / SRS | Steps 00, 50, 51; or adopt an existing approved pair | Requirements with stable IDs |
| UX specs | Step 04 | User journeys, state transitions, edge cases |
| Screen specs | Step 05 | Components, display/interaction rules, selector matrix |
| Design mockups | Step 05a | HTML or Storybook states reviewed with screen specs |
| Test charter | `bdd-spec-analyst` | Normalized acceptance criteria and unresolved gaps |
| Gherkin scenarios | `bdd-feature-writer` | `.test.feature` files with source citations and TC IDs |
| TypeScript steps and Page Objects | `bdd-step-writer` | Executable Playwright test code |
| Validation and requirement-to-test map | Local validation scripts | `tc-map.md` and validation results |
| Coverage and expected-result review | `bdd-reviewer` | Findings and review verdict |
| Playwright execution | `bdd-runner` | Actual browser results and screenshots/traces |
| Evidence and gate reports | Reporter and `bdd-runner` | Machine gate plus human triage when needed |

## Run the included example

Requires Node.js 22+ and npm. No account, credentials, or external application required.

```bash
npm ci
npx playwright install --with-deps chromium
npm run check
npm run test:unit
npm test
npm run report
```

The harness starts a local example form, runs success and validation scenarios, and
writes evidence to `tests/e2e/reports/`. The same command runs in CI.
The HTML design mockup is separate from the example implementation so tests exercise the application.

## Adopt it for a web application

1. Use this repository as a template or copy the workflow folders and test harness into an existing repository.
2. Fill [project context](docs/PROJECT.md), [architecture](docs/ARCHITECTURE.md), and [NFRs](docs/NFR.md).
3. Follow the [adoption guide](docs/ADOPTION.md); use `docs/{project}/` for your requirements and design artifacts.
4. Start with approved BRD/SRS, then follow [the feature workflow](.prompts/tasks/feature-workflow/README.md).
5. Set `BASE_URL` to your test application, set `PROJECT` to its test folder, and run `npm run test:app`.
6. Replace the example with your fixtures, Page Objects, and scenarios. Record the intended test scope and review results before treating the run as a release gate.

## Contents

- [Agent roles](.claude/agents/README.md) and [skill entrypoints](.claude/skills/README.md)
- [Feature workflow, references, and templates](.prompts/tasks/feature-workflow/README.md)
- [Epic workspace template](.prompts/tasks/epic-template/index.md)
- [Documentation index](docs/README.md), [worked example](docs/example/README.md), and [test harness](tests/e2e/README.md)
- [Migration inventory](docs/MIGRATION-INVENTORY.md): retained files, portable replacements, and reference policy
- [Contribution guide](CONTRIBUTING.md) and [security guidance](SECURITY.md)

AI roles are optional helpers. Every document can be authored manually and every validation/test command runs without an AI assistant. Tool and package names identify required integrations; all business examples are generic.
