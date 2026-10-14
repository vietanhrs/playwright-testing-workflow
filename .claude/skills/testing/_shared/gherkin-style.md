# Gherkin style

Write English, declarative business examples using Given/When/Then. Keep selectors, click sequences,
API plumbing, and implementation details in Page Objects. Use one meaningful behavior per scenario.

Each scenario has exactly one unique `@TC-<MODULE>-<NNN>` and one `@ui` or `@fn` classification.
For Scenario Outlines, give each Examples row a unique `tcid` suffix and include `<tcid>` in the title.
See [classification](ui-fn-classification.md) and [test design](test-design-techniques.md).

Each file has `# source:` and `# charter:` paths. Each scenario has `# ac:`, `# oracle:` with
an existing source path/section and exact quote, and one or more `# trace:` records as defined
in [project conventions](project-conventions.md). Keep comments immediately before scenario tags.

Use `@e2e` for multi-screen/actor journeys and `@monkey` for seeded exploratory invariants.
Mark unimplemented behavior `@not-implemented`; excluded cases are not-run. A `@known-fail`
requires a `# known-fail:` issue reference and a title starting with `🔴`; never change its oracle.
See [no fake pass](no-fake-pass.md) for gate behavior.

The default fixture uses a new unauthenticated browser context per test. When adopting shared
storage state, implement an explicit `@isolated` reset for cases requiring a signed-out start.
Network stubs are scoped per context; a stub alone does not imply that authentication is isolated.
