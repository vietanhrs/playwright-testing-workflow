# Project testing conventions — {project}

| Concern | Convention |
|---|---|
| Feature paths and IDs | {namespace, TC format, Outline row policy} |
| Step vocabulary | {shared expressions and project-specific definitions} |
| Selectors | {accessible locator/test ID mapping} |
| API contracts | {paths, versions, mocks/live boundary} |
| Roles and sessions | {fixtures; isolated signed-out behavior} |
| Data lifecycle | {inline inputs, deterministic setup, cleanup, parallel workers} |
| Environment | {required variable names, typed access, readiness and timeout} |
| Reporting | {scope, review revision, result verifier, artifact retention} |

Link canonical sources rather than duplicating rules. Keep secret values and runtime evidence
out of this document. Follow the repository's shared no-fake-pass and oracle rules.
