# Plan a test run

Resolve project, feature/TC scope, and requested layers. Read the package scripts and configuration.
Record prerequisites, selected IDs, expected case count, environment, and exact command in the report.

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
