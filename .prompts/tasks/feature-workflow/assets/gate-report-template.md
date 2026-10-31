# Frontend test gate — {feature-slug}

Status: {draft / generated / reviewed} · Run ID: {id} · Revision: {commit or working-tree fingerprint}

## Execution boundary

| Field | Recorded value |
|---|---|
| Command and working directory | {exact command, project/feature filter} |
| Target | {application / Storybook; non-secret base URL} |
| API mode / contract | {mocked / live / none; contract revision or N/A reason} |
| Browser, viewport and environment | {actual values} |
| Source / test / preview revisions | {revisions} |
| Selected TC IDs / count | {ids and count; requested versus discovered} |
| Start / end | {timestamps} |

## Machine result

| Passed | Failed | Skipped | Not run / interrupted | Retried / flaky | Selected |
|---|---|---|---|---|---|
| {count} | {count} | {count} | {count} | {count} | {count} |

Machine verdict: {PASS / FAIL / NOT RUN}; process exit code: {code or unavailable reason}.
Preserve the reporter's machine result. A strict passing gate requires selected tests to exist,
run and pass without skips, interruption or retries; report unsupported checks as not run.
Do not convert a human exception into a machine pass.

## Evidence

| Artifact | Path / run reference | Availability / missing reason |
|---|---|---|
| Machine gate / result JSON | {path} | {status} |
| HTML report | {path} | {status} |
| Screenshots / trace / logs | {TC-specific paths} | {status or reason} |
| Requirement coverage and TC map | {paths and generation revision} | {status} |
| Triage / bug report | {path} | {status or none} |

## Scope and disposition

[Excluded or unrun requirements/risks, approved exclusion references, unresolved findings and
owner roles. State what a Storybook target or mocked API proves and leaves untested. Coverage
inventory and execution counts are separate facts.]

Responsible review: {role, decision, date, evidence}. This report ends the testing workflow;
it does not authorize application changes, publication or release.
