# Plan a test run

Resolve project, feature/TC scope, and requested layers. Read the package scripts and configuration.
Record prerequisites, selected IDs, expected case count, environment, and exact command in the report.
Record whether the test exercises `mocked-api`, `live-api` or `browser-only` behavior. Confirm
required Storybook/design review and API-contract dependencies were handed off before execution.

From repository root:
- `npm test`: bundled example feature tests.
- `npm run test:e2e`: bundled example journeys, serial.
- `npm run test:app`: real application, requires `BASE_URL` and `PROJECT` environment variables.
- `npm run test:app -- --grep @TC-MODULE-001`: one case within the configured project.

Default runs exclude `@e2e`, `@monkey`, and `@not-implemented`; enable layers explicitly with
`INCLUDE_E2E=1`, `INCLUDE_MONKEY=1`, or `INCLUDE_NOT_IMPLEMENTED=1` as appropriate.
Each feature folder is selected through `PROJECT`, not hardcoded customer tags.
No monkey scenario ships in the starter; add seeded invariants before selecting that layer.

Do not claim full requirement coverage when a subset is requested. Missing environment,
zero matches, or missing data is a blocked/not-run result, not a pass. Use fresh round results;
manual retries do not merge or overwrite the interpretation of the original run.

## Exact requested IDs

When a caller provides an explicit list, preserve it exactly. Set `REQUESTED_TC_IDS` to the
comma- or space-separated TC IDs and use the normal run wrapper; it constructs the selection
and rejects a conflicting separate `--grep`. Do not quietly drop unknown IDs or add others.
For Scenario Outlines request concrete row IDs such as `TC-REQUEST-002a`, not the parent outline tag.
Resolve the correct project and opt-in layer flags before generation; filtered-out requested
IDs must remain `notRun` and prevent PASS. Preflight still applies to explicitly scoped runs.

The portable result format is `workflow-run/v1`, produced by the existing reporter. Do not invent
a second gate verdict or use a source repository's unrelated schema. Read the current harness
commands before selecting a run; callers request scope, not weaker gate semantics.

For optional usability testing, verify the feature's functional run passed first, then select
the usability layer explicitly and report it separately. Read
[the usability method](../_shared/usability-heuristics.md) only for that request.
