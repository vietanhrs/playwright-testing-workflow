# Coverage from approved requirements to browser evidence

Build a denominator from the approved SRS before counting tests. Inventory in-scope UC flows,
acceptance criteria, business rules, permissions, boundary values, transitions and significant
UI risks. Give each testable item a source location and planned scenario or explicit gap.
[The coverage template](../assets/coverage-map-template.md) is a review worksheet; generated
maps and validator reports remain the executable source of trace joins.

Distinguish four facts:

1. **Requirement coverage:** source IDs/anchors have scenarios with observable assertions.
2. **Risk coverage:** important failure modes have cases or an approved scope decision.
3. **Implementation coverage:** scenarios bind to actual test steps and contract selectors.
4. **Execution coverage:** every requested TC ID has an accounted-for result in the current run.

A valid source reference only proves that the source exists. Review whether the scenario asserts
that requirement. Do not claim complete SRS coverage from selected tests alone: missing rows
must remain visible. Out-of-scope requirements carry rationale and an owner decision; tests not
implemented or not run remain gaps rather than passes.

Regenerate `tc-map.md` and SRS coverage after scenario changes, validate their references, then
run BDD review. After execution, join outcomes using stable TC IDs and record target/API boundary,
revision and run ID. A green mocked Storybook case cannot be counted as live-backend evidence.
