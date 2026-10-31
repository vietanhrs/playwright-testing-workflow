# Local run history

The runner produces current machine and human results under `tests/e2e/reports/`. Preserve a run
locally, when useful for comparison, with:

```bash
npm --prefix tests/e2e run report:history -- example
```

The command records the requested project's run under
`tests/e2e/reports/history/{project}/{runId}/run.json` and generates
`tests/e2e/reports/history/{project}/index.html`. Records
use the portable `workflow-run/v1` format. Read [the harness](../../../../tests/e2e/README.md)
for fields, freshness checks and exact output paths.

History contains execution facts; gate conclusions remain in the gate report. Preserve the
requested scope, environment/test boundary and run identity. A previous pass, a later retry or
a different project's result cannot replace the round being judged. Missing cases remain not-run.

All execution evidence and history stay gitignored. Do not copy application screenshots, traces,
tokens, personal data or raw service bodies into the public documentation tree. Before explicitly
authorized external sharing, review and redact evidence and provide a self-contained report.
No history command authorizes posting issues, changing tests or publishing artifacts.
