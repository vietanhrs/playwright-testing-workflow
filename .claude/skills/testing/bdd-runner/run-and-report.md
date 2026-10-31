# Execute and retain evidence

1. Complete the run plan and preflight application readiness, test data, and accounts.
2. Run validators, generate bindings, and execute the selected tests using the harness scripts.
3. Read process exit status and fresh `tests/e2e/reports/gate/results.json` and `gate-decision.md`.
4. Inspect HTML report, screenshots, traces, and failure error text. A missing artifact must be noted, not fabricated.
5. Classify each failure and write the human bug report under the same reports gate directory.
6. If local history is requested, run [the history command](../test-report/index.md) after judging
   this fresh round. Preserve scope and run identity; history is not another judgment.

Playwright execution always produces a machine report when tests are discovered; configuration or
startup failures may occur earlier. In that case report the command/error and do not reuse an old
report as current evidence. The runner script clears the gate directory before generation.
No test or application changes are allowed in this role. Route fixes to the relevant owner.

For an explicit TC list, reconcile requested IDs against result cases and `notRun`: each request
must be accounted for, no outside case may influence its verdict, and missing execution is never
PASS. Record the browser/environment and mocked/live boundary alongside the exact command.
