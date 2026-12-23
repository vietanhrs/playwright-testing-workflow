# 2. Scenario validation and normalization

Owner: [bdd-feature-writer](../../../.claude/agents/bdd-feature-writer.md).

Normalize the supplied Gherkin into the harness format without changing meaning. Apply
[style](../../../.claude/skills/testing/_shared/gherkin-style.md), stable TC IDs and supported
classification. Given establishes state, When names the action, and Then states an observable
outcome. Make Examples explicit and deterministic. Do not invent missing expected results.

Validate syntax, duplicate IDs, scope, unresolved placeholders, metadata and referenced
contracts. Preserve supplied tags/IDs where compatible and document any migration mapping.
Optional supplemental oracle references must resolve and support the assertion.

Use `npm run gherkin:check` from the repository root for source-only validation.
Input validation may run before step bindings exist; record binding work as pending. Full
generation/type checks follow implementation. Handoff validated scenarios and unresolved
questions to [stage 3](step-03-step-implementation.md).
