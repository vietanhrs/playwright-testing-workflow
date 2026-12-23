# Testing agent roles

The first input is supplied Gherkin. These five optional AI roles carry it to verified browser-test results; installing packages does not dispatch agents.

| Agent | Responsibility | Writes |
|---|---|---|
| [bdd-spec-analyst](bdd-spec-analyst.md) | Inspect scenario intent, scope, ambiguity and test prerequisites | Intake charter, scenario decisions and risk notes |
| [bdd-feature-writer](bdd-feature-writer.md) | Normalize supplied scenarios and validate their inventory without changing expected behavior | Gherkin metadata/format, scenario maps and scoped risk links |
| [bdd-step-writer](bdd-step-writer.md) | Bind scenarios to TypeScript steps, fixtures and Playwright Page Objects | Test implementation and generated vocabulary |
| [bdd-reviewer](bdd-reviewer.md) | Independently verify scenario coverage, expected results and implementation | Review findings only |
| [bdd-runner](bdd-runner.md) | Preflight, execute exact scope, triage and retain fresh evidence | Ignored execution results and history |

Each role follows [operating rules](../skills/testing/_shared/agent-operating-rules.md), its linked skill and the [workflow](../../.prompts/tasks/feature-workflow/README.md). Existing API contracts and selector documentation support implementation. BRD/SRS, UX and design-preview authoring are outside this workflow.
