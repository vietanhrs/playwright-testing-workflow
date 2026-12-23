# Environment rules

The starter reads `BASE_URL`, `PROJECT`, `TEST_TARGET`, requested TC IDs and layer flags through its runner/configuration. No credentials are needed for the local example. Export variables in the shell or CI; `.env` is not automatically loaded.

Keep test inputs and expected values in Gherkin Examples or synthetic fixtures. Environment configuration contains locations, runner options and secrets, not business expectations. Centralize adopted role credentials in typed support helpers, fail clearly on missing credentials and never substitute a different role silently.

Do not print secrets or commit `.env`, storage state, tokens, sensitive screenshots or raw service bodies. `.env.example` contains placeholders. Keep generated execution evidence in ignored directories and redact it before any authorized sharing.

Preflight required tools, installed dependencies/browser, application readiness, account role, data and API availability for the selected boundary. Report unavailable prerequisites as blocked/not run. A runner may read configuration and execute the authorized suite; it does not rewrite environment files or application settings to manufacture readiness.
