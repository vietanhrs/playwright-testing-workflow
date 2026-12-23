# Scoped testing risks

Use the [risk template](../../../../.prompts/tasks/feature-workflow/assets/risk-map-template.md) in `docs/{project}/quality/spec-review/risk-map.md#<feature-slug>` when risk notes help choose or review the supplied tests.

For each relevant risk, record a stable ID, consequence, affected scenario IDs, evidence, priority, current coverage and unresolved decision. Consider role/ownership violations, duplicate actions, state loss, concurrency, stale data, partial failures and recovery only where the scenario scope makes them relevant.

Classify coverage as supplied automated scenario, proposed additional scenario, manual exploration or unresolved question. A proposal needs an explicit expected outcome before implementation. Manual plans do not count as executed automation. No arbitrary number of implicit or negative cases is required.

The reviewer verifies that claimed high-impact coverage has a real assertion and that exclusions are visible. An observed behavior can identify a risk but cannot establish the expected business policy. Keep the distinction between untested product areas and missing implementation of a requested scenario.
