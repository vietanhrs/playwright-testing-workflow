# Execute and retain fresh evidence

1. Complete the run plan and preflight. Record failed/unavailable prerequisites honestly.
2. Execute the selected suite through its wrapper so validation, generation, selection and reporting remain consistent.
3. Read the process status and fresh `tests/e2e/reports/gate/` manifest, execution log, result, gate decision and `verification.json`. Run `npm run verify:result` from `tests/e2e/` before reporting a result as verified; a readable result JSON alone is insufficient.
4. Reconcile every requested TC ID with cases and `notRun`, including all outline rows. Verify project, command/scope, timestamps, run identity, unchanged input fingerprints and evidence content. Read the verdict and reason: both a verified FAIL and an ERROR exit nonzero, but they mean different things.
5. Inspect error text, screenshots, traces and the browser report. List missing evidence with its reason. Diagnose scenario/script/environment causes before reporting a product bug.
6. The wrapper retains round files under `tests/e2e/reports/rounds/{runId}/`, and the reporter copies attachments into that round's `assets/` directory. Check these paths before claiming evidence was retained. Use [local history](../test-report/index.md) when a project dashboard or a further snapshot is useful. Keep the original verdict/attempts visible.

Startup or configuration failures can occur before a reporter produces results. Report the actual command and error with ERROR/blocked scope; never reuse a previous run's JSON as this run's evidence. The wrapper clears the gate directory before generation, and a missing current result cannot be hand-filled as PASS or a product FAIL. Invalid or changed evidence is ERROR even if an earlier report said PASS.

The runner does not fix tests or the application. Route findings to their owner. A necessary rerun uses a new identity and records the reason; no expectation edits, hidden retries or merging of unrelated environments can erase the original result.

The human report is an interpretation of machine evidence, not another competing result schema. Keep all execution artifacts under the ignored report paths.
