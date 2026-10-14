# Security and evidence

Use a disposable test environment with synthetic data. Keep credentials in local environment
variables or CI secrets. Never commit `.env`, authenticated storage state, cookies, screenshots,
traces, or videos containing real user data. Generated reports are ignored by version control.

Review and redact evidence before sharing it. Browser traces can include network payloads.
For security reports, use the repository's private vulnerability reporting mechanism when
available; otherwise contact a maintainer privately before opening a public issue with details.
