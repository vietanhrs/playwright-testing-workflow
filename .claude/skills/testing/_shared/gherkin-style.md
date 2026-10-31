# Gherkin style

Write English, declarative business examples using Given/When/Then. Keep selectors, click sequences,
API plumbing, and implementation details in Page Objects. Use one meaningful behavior per scenario.

Each scenario has exactly one unique `@TC-<MODULE>-<NNN>` and one `@ui` or `@fn` classification.
For Scenario Outlines, give each Examples row a unique `tcid` suffix and include `<tcid>` in the title.
See [classification](ui-fn-classification.md) and [test design](test-design-techniques.md).

Each file has `# source:` and an anchored `# charter:` path to
`docs/{project}/quality/spec-review/charter.md#<feature-slug>`. Each scenario has `# ac:`, `# oracle:` with
an existing source path/section and exact quote, and one or more `# trace:` records as defined
in [project conventions](project-conventions.md). Add `# srs_ref:` for the explicit source
conditions it proves, plus plain English `# business:` and `# business_expected:` descriptions.
Keep comments immediately before scenario tags. Definitions and exclusions are in
[coverage guidance](../coverage/index.md); an inferred association never counts as coverage.

Use `@e2e` for multi-screen/actor journeys and `@monkey` for seeded exploratory invariants.
Use `@usability` only for a separately requested [usability phase](usability-heuristics.md).
Mark unimplemented behavior `@not-implemented`; excluded cases are not-run. A `@known-fail`
requires a `# known-fail:` issue reference and a title starting with `🔴`; never change its oracle.
See [no fake pass](no-fake-pass.md) for gate behavior.

`@out-of-scope` permanently excludes a scenario from execution and requires
`# scope-decision: <owner; reason; decision source>`. Its oracle, trace and source-condition
references remain valid, but it contributes no automated coverage or passing result.

The default fixture uses a new unauthenticated browser context per test. When adopting shared
storage state, implement an explicit `@isolated` reset for cases requiring a signed-out start.
Network stubs are scoped per context; a stub alone does not imply that authentication is isolated.

When a scenario depends on API behavior, cite the approved contract for request/response assertions
and the SRS for business outcomes. Declare whether responses are mocked or live in the feature's
coverage notes. A mock validates frontend behavior against the chosen response; it does not prove
that a live service implements the contract. Storybook stories are design previews, not test oracles.

For OpenAPI use an explicit comment such as
`# api_contract: docs/example/contracts/openapi.yaml operations=createRequest,getRequest`.
A stub for a specific response can use `operation=createRequest response=503`; the validator
checks that operation and status exist. For another contract format use
`# api_contract: <repo-path> adapter=manual review=<review-path>#<anchor>` and record the
reviewed operations, shapes and outcomes in that review section. The mechanical check validates
the reference; the named reviewer verifies semantics. Keep `@mocked` and `@live-api` mutually
exclusive; a scenario containing a stub uses `@mocked @isolated` even if later calls are live.
