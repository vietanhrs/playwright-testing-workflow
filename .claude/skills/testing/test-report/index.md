# Local run history and evidence snapshots

Current reports live under `tests/e2e/reports/`. Retain a completed round with:

```bash
npm --prefix tests/e2e run report:history -- example
```

The command uses `workflow-run/v2`, stores `tests/e2e/reports/history/{project}/{runId}/run.json` with copied attachments and updates `tests/e2e/reports/history/{project}/index.html`. Read [the harness](../../../../tests/e2e/README.md) for the supported checks and output paths.

First run `npm --prefix tests/e2e run verify:result`. Inspect its verdict/reason: a valid FAIL has a nonzero exit, while unverifiable inputs/evidence or incomplete execution are ERROR. Never archive a raw PASS as a verified pass when integrity checks failed.

The browser wrapper already retains logs/results under `tests/e2e/reports/rounds/{runId}/`; reporter attachments are copied into that round's `assets/` with content fingerprints. Optional history adds a project dashboard and another evidence snapshot. Archive the current round before a rerun clears `reports/gate/` if that dashboard is needed.

Preserve scope, source identity, environment/boundary, cases/attempts, verdict and evidence references. Check that referenced evidence remains reachable; explicitly record anything not retained. A different project, later retry or earlier pass cannot substitute for the current round.

Snapshots contain execution facts. Human interpretation remains in the gate/triage report, and neither becomes an oracle for future expected values. Missing cases stay not run.

All execution evidence/history remain gitignored. Avoid committing screenshots, traces, service bodies, tokens or personal data to documentation. Authorized external sharing requires a self-contained, reviewed and redacted evidence package. Snapshotting itself authorizes no publication or issue creation.
