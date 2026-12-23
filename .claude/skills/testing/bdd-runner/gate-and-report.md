# Result verification and triage

The machine gate passes only when the run finishes successfully, the selected scope is nonempty and every selected case passes on its first attempt without skips, expected failures or active known-fail markers. Human accepted risk does not rewrite these facts.

| Verdict | Meaning |
|---|---|
| PASS | Every requested case passed on its first attempt and result integrity checks succeeded |
| FAIL | Executed tests failed, passed only after a retry, had expected-failure status or retained an active known-fail marker; triage still determines the cause |
| ERROR | Setup/launch/global timeout failure, empty or incomplete execution, skipped or missing requested cases, unexpected/duplicate IDs, or missing/stale/inconsistent evidence |

Results use `workflow-run/v2`: run identity/timestamps, project/target, requested IDs, `notRun`, verdict/reasons, input fingerprint/revision and case attempts/evidence with tested boundary. Run `npm run verify:result` from `tests/e2e/`: it checks the manifest, current inputs, scope/counts, process status and attachment content. Read both verdict and reason because verified FAIL and ERROR both exit nonzero. A successful process exit, green screenshot or old report alone is insufficient.

Consult `reports/gate/verification.json` alongside the raw reporter result: an integrity failure can make the verified verdict ERROR even if raw `results.json` or `gate-decision.md` says PASS. Preserve that discrepancy as evidence. Required inputs that cannot be verified remain ERROR/not run rather than a fabricated test result.

| Classification | Required evidence | Owner |
|---|---|---|
| Product defect | Supplied expectation is sound, implementation/assertion is sound, actual behavior contradicts it | Application owner |
| Scenario defect | Contradictory/incorrect supplied expectation or lost input scope | Scenario owner / feature writer |
| Script defect | Locator, fixture, step or assertion fails to implement the scenario | Step writer |
| Environment/data issue | Setup, account, service or seeded-state evidence explains the failure | Environment owner |
| Known defect | Existing issue actually matches the current reproduced failure | Existing issue owner |
| Unconfirmed observation | Evidence does not yet establish expected behavior or cause | QA / scenario owner |

Severity follows consequence, independently of classification. Reproduce candidates where needed within scope; do not call every timeout a product bug. Passing on retry alone is insufficient proof of flakiness. A passing known-fail needs review rather than automatic removal of its marker.

Write `tests/e2e/reports/gate/bug-report.md` with finding ID and TC IDs, severity/class, command/environment/data, expected scenario/contract quote, actual result and decisive error, relative evidence links, owner and remaining uncertainty. Use [the report templates](../../../../.prompts/tasks/feature-workflow/CATALOG.md).

Keep unsupported evidence, unavailable checks and not-run cases explicit. Reporter attachments are copied to `tests/e2e/reports/rounds/{runId}/assets/`, and the wrapper retains the round's logs/results. Check retention before relying on it, and use [run history](../test-report/index.md) for a project dashboard or a further snapshot. Review/redact before authorized sharing; report generation does not authorize messages or issue creation.

End the handoff with exact scope, PASS/FAIL/ERROR, blocked/not-run cases, evidence locations and next owners. This is a test execution result, not a release or business approval.
