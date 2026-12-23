# 7. Verified results, evidence and gate report

Owner: reporter, independent result verifier, and [bdd-runner](../../../.claude/agents/bdd-runner.md).

Use the [harness result-verification command](../../../tests/e2e/README.md) before reporting a
gate. Reconcile selected cases and Examples with actual executions, process status, retries,
counts, input identity and evidence references. Reject stale, malformed or incomplete reports.
A JSON field saying PASS is not sufficient proof.

Write the [gate report](assets/gate-report-template.md). Preserve machine verdict and distinguish
failed behavior from command/environment/report errors and unrun scope. Strict PASS requires
nonempty, complete first-attempt success. Exemptions and known-failure labels do not erase failures.

Reproduce suspected defects and cite expected versus actual behavior before adding a
[bug record](assets/bug-report-template.md). Scenario ambiguities return to the owner; test defects
return to implementation; environment/data blockers return to preparation. Do not hide failed
attempts after reruns. Optional local history preserves each round with its evidence and boundary.

Follow [evidence handling](../../../SECURITY.md). No tracker posting, application changes or
release action is implied by this report. This stage completes the testing workflow.
