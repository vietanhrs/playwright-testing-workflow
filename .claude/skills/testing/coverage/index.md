# Scenario inventory and implementation coverage

The first denominator is the supplied Gherkin inventory, including every concrete Examples row. The map links scenario/TC IDs to matching step definitions. Page Object usage and assertion meaning require reviewer inspection; a generated match does not certify them.

From repository root:

```bash
npm --prefix tests/e2e run gen:tc-map -- example submit-request
npm --prefix tests/e2e run gen:coverage -- example
# Also fail if any active supplied scenario has missing or ambiguous step bindings:
npm --prefix tests/e2e run gen:coverage -- example --require-complete
```

Replace the project and scope with the requested ones. Outputs live under `docs/{project}/quality/spec-review/{feature-slug}/tc-map.md` and `docs/{project}/quality/coverage/`. Use `# scope:` or the feature filename for grouping. Regenerate derived maps from the current features/bindings rather than editing them manually.

The inventory supports quoted Cucumber expressions with built-in parameter types. `bddgen` remains the binding execution check; custom expression forms require an appropriate adapter instead of treating an unsupported static match as certified coverage.

Distinguish four facts: supplied scenarios, implemented bindings, reviewed assertions and executed results. Never label binding completeness as full business-requirement or product coverage. An optional upstream trace preserves context; it is not a requirement to create BRD/SRS documents.

Keep undefined/ambiguous bindings, excluded scenarios and unavailable implementation visible. An owner decision can change the requested scope with a recorded reason, but it cannot turn a failed/not-run selected case into a pass. Cases excluded by a layer flag still count as missing if explicitly requested for that run.

The reviewer verifies that each implemented Then proves the original outcome. The runner later reconciles requested IDs with fresh results. [Run history](../test-report/index.md) contains execution facts, not inferred coverage.
