# Implement steps

Read the scenario and its screen contract, then search [the step vocabulary](../../../../tests/e2e/STEP-VOCABULARY.md).
Reuse an existing step when its meaning matches. Otherwise add a clear, parameterized expression
under `tests/e2e/src/steps/{project}/` and a Page Object under `src/pages/{project}/`.

Import Given/When/Then from the shared fixture. Extend the existing Page Object base and register
new Page Objects as fixtures. Steps delegate interactions and assertions; Page Objects own locators,
waits, and browser behavior. Each Then must have an observable falsifiable assertion.

Use screen-contract test IDs and accessible roles/labels. Prefer web-first assertions and explicit
readiness over sleeps. Keep expected values from the specification and scenario. Do not catch
assertion errors or silently skip missing prerequisites. Use the existing unauthenticated context
unless the charter requires another role; implement required authentication fixtures explicitly.

Regenerate vocabulary, validate steps, typecheck, and generate bindings. Changes to shared support
or config need proportionate review and must stay within the requested scope; preserve gate semantics.
Hand test execution to the runner after review. See [vocabulary lifecycle](step-vocabulary.md).
