# Credentials and execution evidence

Keep environment values, browser storage state, cookies, tokens, screenshots, traces, and
runtime reports out of version control. The checked-in example uses synthetic data.

Use local environment files or CI secrets for authentication. Record variable names and
redacted target information in reports. Redact authorization headers and secret-bearing
URLs or command arguments before sharing logs; automated redaction is a safeguard, not a
substitute for inspecting artifacts. Traces and screenshots can contain user data.

Run in the configured test environment with scoped accounts, isolated fixtures, and an
explicit cleanup policy. Record environment or data failures as blockers rather than changing
expectations. External posting or deployment requires its own authorization.

For a security issue in this scaffold, share a minimal reproduction privately with the
repository maintainer; do not include live credentials or personal data.
