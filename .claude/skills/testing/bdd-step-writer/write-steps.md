# Implement scenario bindings

Read the selected Gherkin, intake decisions and [vocabulary](../../../../tests/e2e/STEP-VOCABULARY.md). Reuse expressions only when their semantics match. Place thin step definitions under `tests/e2e/src/steps/{project}/` and Page Objects under `src/pages/{project}/`.

Import Given/When/Then from the shared fixture, extend the existing Page Object base and register fixtures. Page Objects own locators, waits, interactions and assertions. Every Then/And/But outcome reaches a falsifiable assertion using supplied expected values. A helper returning a value without asserting it does not satisfy a Then.

Prefer accessible roles/labels and existing stable test IDs. Read selector documentation when available; otherwise inspect controls to establish a stable binding and record it as test-binding context. Do not require authoring full screen specifications. Inspecting actual controls may identify a locator, not the expected result.

Use web-first assertions, deterministic scenario data and explicit readiness. Avoid fixed sleeps, hardcoded environment URLs, swallowed failures and implicit account fallback. Every case gets isolated browser state; shared service data also needs unique records or a deliberate serial strategy and cleanup. Implement `@isolated` authentication resets when using shared storage state.

For API assertions/mocks, read the actual operation, method/path, request shape, response and errors. Verify that frontend calls and stubs agree with that contract. Mark boundaries as mocked or live. A browser-only scenario that makes no API-contract assertion need not invent an API specification.

Keep application behavior and feature expectations unchanged. Missing required contract facts return to the appropriate owner. Regenerate vocabulary, run static checks/typechecking and generate bindings. Hand the implementation to independent review before execution. Shared helper changes require proportionate regression scope; do not weaken framework gates for one case.
