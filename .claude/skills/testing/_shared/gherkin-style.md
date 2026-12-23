# Gherkin input and normalization

Use English Given/When/Then scenarios with observable outcomes. The supplied Gherkin is the primary oracle. Keep selectors, low-level click sequences and API plumbing in Page Objects unless the input explicitly tests that interface.

Require one unique `@TC-<MODULE>-<NNN>` and exactly one `@ui` or `@fn` per scenario. For Scenario Outlines, each Examples row has a unique `tcid` and the scenario title contains `<tcid>`. Account for every row separately. See [classification](ui-fn-classification.md).

Metadata needed only for identity, selection and contract assertions may be added during normalization. Do not silently change data, expected values, roles, branches or scenario scope. Preserve an input revision or recorded original when normalizing pasted Gherkin.

Optional file comments include `# scope: <feature-slug>`, source references and an intake charter link. Optional scenario comments include exact supplemental oracle citations:

```gherkin
# oracle: docs/example/contracts/selectors.md#request-form-selector-binding ("Input, focus, value and 80-character limit")
```

Use real paths/anchors/quotes. An explicit supplied Then needs no self-citation, AC ID, SRS reference or screen document to become testable. Retain valid adopted requirement/condition references when available; do not fabricate them.

API-dependent expectations use the actual contract:

```gherkin
# api_contract: docs/example/contracts/openapi.yaml operations=createRequest,getRequest
# api_contract: docs/example/contracts/openapi.yaml operation=createRequest response=503
```

For another format, use `# api_contract: <repo-path> adapter=manual review=<review-path>#<anchor>` and record reviewed operations, shapes and outcomes there. The mechanical check validates the reference; the reviewer checks semantics. Mark mocked or live service boundaries explicitly with `@mocked` or `@live-api`; they are mutually exclusive. A scenario with a stub uses `@mocked @isolated` and discloses any remaining live dependencies.

Playwright already creates a separate browser context per test. `@isolated` expresses a clean authentication/setup requirement; when shared storage state is adopted, implement the reset explicitly. It is not proof of data or service isolation.

`@e2e` selects journeys; `@monkey` and `@usability` are optional separate scopes. Mark unavailable implementation `@not-implemented`; it remains not run until explicitly implemented/executed. `@out-of-scope` requires `# scope-decision: <owner; reason; decision source>` and never contributes a passing result. Do not use exclusion tags to hide requested work.

A `@known-fail` has a `# known-fail:` issue reference and a title beginning with `🔴`; preserve its oracle. See [no fake pass](no-fake-pass.md) for strict gate behavior.
