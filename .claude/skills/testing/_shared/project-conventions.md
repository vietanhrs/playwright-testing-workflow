# Project conventions

Resolve `<project>` once and use that slug consistently in documentation, features, steps and Page Objects. The automation stages begin with Gherkin. The feature writer can first [author it](../bdd-feature-writer/write-first-input.md) from supplied behavior. Existing project naming and authoritative IDs should survive adoption.

```text
tests/e2e/
  features/{project}/{area}/{feature-slug}.test.feature
  src/steps/{project}/{area}.steps.ts
  src/pages/{project}/{Screen}Page.ts
  src/steps/_shared/
  src/pages/_base/BasePage.ts
  reports/                         # ignored execution evidence

docs/{project}/
  contracts/                       # supporting API/selector contracts, when needed
  quality/spec-review/charter.md
  quality/spec-review/scenario-review.md
  quality/spec-review/risk-map.md
  quality/spec-review/{feature-slug}/tc-map.md
  quality/spec-review/{feature-slug}/review.md
  quality/coverage/coverage.md
  quality/coverage/coverage-review.html
```

A project may retain existing unambiguous paths. The charter records scenario intake and run scope; it is an output of this workflow, not a required upstream business artifact. Use explicit feature anchors for shared charter/risk sections and stable IDs for decisions.

A step under `src/steps/{project}/` imports the fixture from `../../fixtures/test.js` and pages from `../../pages/{project}/`. A Page Object extends `../_base/BasePage.js`. Match an existing working file's depth.

Each scenario has a stable unique `@TC-<MODULE>-<NNN>` and exactly one `@ui` or `@fn`. Each outline row has a distinct `tcid`, referenced by `<tcid>` in the title. The executable inventory contains concrete row IDs, not the outline's parent tag. Preserve IDs when wording or implementation changes.

The scenario supplies the automation oracle. For newly authored inputs, preserve the original behavior/acceptance-note reference and verify that the scenario reflects it; authored text cannot justify an invented expectation. Optional `# scope:` groups maps under a feature slug; otherwise the feature filename supplies grouping. Optional `# source:`, `# charter:`, `# oracle:`, `# ac:`, `# trace:`, `# srs_ref:`, `# business:` and `# business_expected:` preserve additional adopted context. They do not create a requirement to author missing BRD/SRS/screens. Supplied links and claims must remain valid; unsupported coverage claims are findings.

Read [Gherkin style](gherkin-style.md) for API-contract and scope metadata. [Coverage](../coverage/index.md) measures the supplied scenario inventory and its implementation bindings, not product-wide requirements completeness.

`PROJECT` selects the feature folder. `TEST_TARGET=app` and `BASE_URL` select an external application; the bundled example runs locally. Read the actual [harness configuration](../../../../tests/e2e/README.md) for layer flags. Journey, exploratory, usability and unimplemented scopes are explicit selections. Account for every requested ID even if a layer flag excludes it.

Record browser and `browser-only`, `mocked-api` or `live-api` boundaries. A mixed scenario that stubs any dependency discloses that fact; mock-backed success cannot imply that dependency passed live verification.
