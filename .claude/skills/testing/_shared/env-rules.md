# Environment rules

The starter reads `BASE_URL`, `PROJECT`, `TEST_TARGET`, and layer include flags in the runner
and Playwright config. No credentials are needed for the local example. Export variables in the
shell or CI; the starter does not automatically read `.env`.

Keep test inputs and expected values in scenarios, Examples, or synthetic fixtures. Keep real
credentials in local environment variables or CI secrets. When adopting role-based login, centralize
typed credential access in a support module, fail on missing values, and never print secrets.
Do not scatter credential reads through steps. `.env.example` contains placeholders only.
