# E2E gate report — {scope}

Status: {generated/reviewed/not run} · Run ID: {id} · Previous attempt: {id or none}

## Scope and provenance

| Field | Actual value |
|---|---|
| Command / working directory / timeout | {exact values, with secrets redacted} |
| Requested TC IDs and Examples | {nonempty scope; explicit exclusions} |
| Scenario / test / supporting contract identity | {reviewed and executed revisions/content identities} |
| Target / browser / environment | {non-secret values} |
| Application build | {observed build/deployment identity, or unknown} |
| API boundary | {live/mock/none and contract reference} |
| Start / finish / process exit | {actual timestamps and status} |
| Result and evidence directory | {canonical paths for this run} |
| Verification command and status | {actual result; unavailable reason if not run} |

| Passed | Failed | Skipped | Not run / interrupted | Retried / flaky | Expected executions |
|---|---|---|---|---|---|
| {n} | {n} | {n} | {n} | {n} | {n} |

Machine verdict: {PASS / FAIL / ERROR / NOT RUN}. Preserve the actual verifier status.
Strict PASS requires every selected execution to pass first attempt, with consistent scope,
provenance and evidence. A human waiver or known-failure label cannot rewrite the result.

## Evidence and triage

| Artifact / finding | TC ID / run reference | Path / expected-versus-actual evidence | Owner / disposition |
|---|---|---|---|
| {result/report/trace/screenshot/log/bug} | {id} | {reference or unavailable reason} | {role/action} |

Classify scenario uncertainty, test defects, environment/data blockers, and reproduced application
failures separately. Keep missing/unexpected/duplicate IDs and unrun scope visible. Report what
mocked dependencies leave untested. This report does not authorize application changes or release.
