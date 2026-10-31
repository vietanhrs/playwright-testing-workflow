# Implement steps

Read the scenario and its screen contract, then search [the step vocabulary](../../../../tests/e2e/STEP-VOCABULARY.md).
Read the screen's Storybook state map and any approved operations in
`docs/{project}/contracts/openapi.yaml` before implementing request/response assertions or mocks.
Reuse an existing step when its meaning matches. Otherwise add a clear, parameterized expression
under `tests/e2e/src/steps/{project}/` and a Page Object under `src/pages/{project}/`.

Import Given/When/Then from the shared fixture. Extend the existing Page Object base and register
new Page Objects as fixtures. Steps delegate interactions and assertions; Page Objects own locators,
waits, and browser behavior. Each Then must have an observable falsifiable assertion.

Use screen-contract test IDs and accessible roles/labels. Prefer web-first assertions and explicit
readiness over sleeps. Keep expected values from the specification and scenario. Do not catch
assertion errors or silently skip missing prerequisites. Use the existing unauthenticated context
unless the charter requires another role; implement required authentication fixtures explicitly.

For a mocked boundary, verify the frontend sends the contract's method/path/body and handles its
documented success/error shapes. For a live boundary, use authorized test data and verify the
observable application outcome. Keep both test modes labeled; a Storybook story or stubbed response
does not prove live integration. Missing contract details or selector definitions go back to their
owners before implementing dependent assertions. Do not create an application implementation here.

Regenerate vocabulary, validate steps, typecheck, and generate bindings. Changes to shared support
or config need proportionate review and must stay within the requested scope; preserve gate semantics.
Hand test execution to the runner after review. See [vocabulary lifecycle](step-vocabulary.md).
