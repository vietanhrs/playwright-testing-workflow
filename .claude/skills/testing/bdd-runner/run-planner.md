# Plan an exact test run

Read the current harness scripts/configuration, reviewed scenario scope and requested test target. Record project, source/review identity, concrete TC IDs, layer, browser, environment, expected count, command and `browser-only`, `mocked-api` or `live-api` boundary.

From repository root:

- `npm test`: bundled example feature scope.
- `npm run test:e2e`: bundled example journeys.
- `npm run test:app`: adopted application, with `BASE_URL` and `PROJECT` set.
- `REQUESTED_TC_IDS=TC-MODULE-001 npm run test:app`: one exact case in that project.

For an explicit list, set `REQUESTED_TC_IDS` to the exact comma/space-separated concrete IDs and use the run wrapper. It derives the browser selection and rejects user-supplied `--grep`, reporter, configuration and other scope overrides. Only `--headed` and `--workers=N` wrapper options are supported. Do not silently discard unknown IDs or add cases. Outline requests use row IDs, not the parent tag. Without an explicit list, the wrapper records the active concrete inventory as the requested set before execution.

Enable journey, monkey, usability or unimplemented scopes only when requested using the supported flags in [the harness](../../../../tests/e2e/README.md). A filtered-out requested case remains not run and prevents PASS. No monkey engine ships by default.

Preflight installed tools/dependencies/browser, feature validity/bindings, application availability, role credentials and fixture data required for this boundary. Existing API contracts are required for their dependent assertions; BRD/SRS/UX/Storybook are not execution prerequisites. Missing setup or zero matches is blocked/not run, never pass.

`WORKFLOW_TIMEOUT_SECONDS` bounds each wrapper command (default 300, supported range 1–3600). The wrapper executes structured argument arrays, runs prerequisites in order and stops after a failed command; later commands remain explicitly skipped. Read `execution.json` to distinguish a test failure from a launch error, timeout or skipped browser run. Additional verification commands use the documented `verify:commands` manifest rather than shell command strings.

Run only the authorized target and scope. Record broader prerequisite checks separately. Do not change configuration, environment files, assertions or application behavior to prepare a passing result. If relevant test artifacts changed after review, obtain the affected review before relying on it.
