# 3. TypeScript steps, fixtures and Page Objects

Owner: [bdd-step-writer](../../../.claude/agents/bdd-step-writer.md).

Implement the selected scenarios in `tests/e2e/src/steps/{project}/` and Page Objects in
`src/pages/{project}/`. Reuse unambiguous step vocabulary. Bind locators to accessible semantics
or a documented selector contract and keep fixture state isolated.

Implement each Then as a meaningful Playwright assertion. Check relevant persistence or API
responses when the scenario requires them. If mocking, use the applicable API contract and
label the scope. Do not turn a failed API call into success, swallow assertions, use fixed sleeps,
or change expected outcomes based on the live application.

Read [implementation standards](../../../docs/DEVELOPMENT_STANDARDS.md) and
[no-fake-pass rules](../../../.claude/skills/testing/_shared/no-fake-pass.md).
Application defects are findings; changing application behavior is outside this stage.
Handoff code and fixture/contract notes to [stage 4](step-04-validation-and-mapping.md).
