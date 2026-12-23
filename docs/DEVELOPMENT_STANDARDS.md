# Test implementation standards

Use TypeScript, Playwright and the existing BDD bindings. Keep step definitions, Page Objects,
fixtures and feature files in the project namespaces under `tests/e2e/`.

- Keep expected outcomes in the supplied scenarios; implementation code only realizes them.
- Use accessible locators or stable selector contracts; avoid sleeps and positional selectors.
- Use Playwright assertions and observable readiness rather than timing guesses.
- Isolate test data and sessions. Make cleanup explicit, even after failures.
- Match API stubs to the declared contract and report their boundary.
- Avoid duplicate/ambiguous step expressions, skipped cases, retry-based acceptance and assertions hidden in broad catches.
- Keep review and execution tied to the exact input/test revision. Generated specs are not hand-edited.

Run [the harness checks](../tests/e2e/README.md), then perform an independent semantic review.
Static binding coverage cannot prove the assertion is meaningful or the application is correct.
