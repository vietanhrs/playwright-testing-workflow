# Project conventions

The six agent roles serve any project. Resolve the requested project once and use its slug
consistently in docs, features, steps and Page Objects. Reusable guidance is English and contains
no customer names, private hostnames, email domains or absolute machine paths.

## Placeholders and layout

| Placeholder | Meaning |
|---|---|
| `<project>` / `{project}` | Project folder under `docs/` and `tests/e2e/features/` |
| `<MODULE>` | Stable uppercase code in AC and TC IDs, such as AUTH or REQUEST |
| `<feature-slug>` | Stable feature anchor in the shared charter and risk map |
| `<area>` | Feature grouping under a project's tests |

```text
docs/{project}/
  features/brd/BRD.md
  features/srs/SRS.md
  features/design/ux/
  features/design/screens/
  features/design/storybook.md
  contracts/openapi.yaml
  quality/srs-review/srs-review.md
  quality/spec-review/charter.md
  quality/spec-review/risk-map.md
  quality/spec-review/{feature-slug}/tc-map.md
  quality/spec-review/{feature-slug}/review.md
  quality/coverage/coverage.md
  quality/coverage/coverage-review.html

tests/e2e/
  features/{project}/{area}/{feature-slug}.test.feature
  src/steps/{project}/{area}.steps.ts
  src/pages/{project}/{Screen}Page.ts
  src/steps/_shared/
  src/pages/_base/BasePage.ts
```

The [source map](doc-sources.md) defines document authority and Storybook references. Existing
adopted document filenames can stay stable when resolution is unambiguous. The shared charter
uses explicit feature anchors, not separate charter files. AC IDs remain unique across its sections.

A step at `src/steps/{project}/` imports fixtures as `../../fixtures/test.js`, support as
`../../support/` and pages as `../../pages/{project}/`. A Page Object extends
`../_base/BasePage.js`. Match the depth of an existing working file.

## Scope and runtime

Use `tests/e2e/` commands or root forwarding scripts. `PROJECT` selects a feature folder;
`BASE_URL` selects an external application when `TEST_TARGET=app`. The bundled example is local.
Journey, monkey, usability and not-implemented scopes are explicit selections; use the flags and
scripts in [the harness](../../../../tests/e2e/README.md). A selected test that does not run is
not evidence of a pass. State whether a frontend boundary uses contract-based mocks or live services.

## Requirement and screen trace

Each scenario has one or more comments in this exact shape:

```text
# trace: req=<kind>:<slug>#<id> screen=<path>[,<path>…]
```

Both fields are mandatory in this order, single-space separated; no spaces inside either value.
A bare `UC-01` is not globally unique, so the document kind/slug and project namespace are needed.

| Kind | Slug | ID | Preferred document |
|---|---|---|---|
| srs | Requirement filename stem; `srs` for canonical SRS.md | UC or other defined requirement ID | `docs/{project}/features/srs/` |
| brd | Requirement filename stem; `brd` for canonical BRD.md | Objective or defined requirement ID | `docs/{project}/features/brd/` |
| bs, bp | Filename stem | Document subsection or defined ID | `docs/{project}/features/{kind}/{slug}.md` |

The resolver must find exactly one matching document. Legacy epic sources remain adoption inputs;
do not create competing active definitions with the same kind/slug. See the harness for supported
legacy resolution. Each ID must actually be defined, not merely mentioned in prose.

`screen=` contains repository-relative screen specification paths, optionally with a section
anchor. Several screens are comma-separated. `screen=none` is allowed only for a non-`@ui`
case whose behavior has no screen contract; it is not a way to bypass missing UI specifications.

A scenario tracing N requirements has N trace lines. The map key is (requirement, TC ID);
multiple screens remain one cell, preventing a requirement × screen cross-product from inflating
coverage. The map documents linkage, not execution success.

The generator/validator fails on missing/malformed trace records, unsupported kind, ambiguous
or absent document, undefined requirement, missing screen/anchor, or `screen=none` on `@ui`.
It does not emit partial rows as if they were valid coverage.

## Condition coverage

`# trace:` links the requirement and screen. `# srs_ref:` identifies the exact SRS conditions
proved by the scenario; both are required for scenarios exercising SRS behavior:

```gherkin
  # ac: AC-REQUEST-01
  # oracle: docs/example/features/srs/requests.md#uc-01 ("A valid request appears in the request list.")
  # trace: req=srs:requests#UC-01 screen=docs/example/features/design/screens/request-form.md
  # srs_ref: UC-01-MAIN-S1, BR-01
  # business: A member submits a valid request.
  # business_expected: The new request appears in that member's list.
  @TC-REQUEST-001 @fn
  Scenario: Submit a valid request
```

Examples above demonstrate syntax; replace paths and quote with the actual approved requirement.
Condition IDs are explicit source IDs: `UC-01-MAIN-S1`, `UC-01-A1`, `UC-01-E1`,
`UC-01-F-TITLE`, `BR-01`, `SM-01-T01`, `PF-01-S1`, `NFR-01`. Claim only conditions the test proves.
Do not interpret an inferred relationship or a passing run as condition coverage.

Every scenario also has English `# business:` and `# business_expected:` comments for a reviewer.
Keep these free of selectors and code. They describe the scenario, not an additional oracle.
Use [coverage guidance](../coverage/index.md) for generation, exclusions and review.

Metadata remains comments: `# source:` records consulted sources, `# charter:` points to the
feature section, `# ac:` identifies its criterion, `# oracle:` quotes the expectation,
`# trace:` links requirement/screens, and `# srs_ref:` names conditions. Tags select test
scope; do not convert trace metadata into selection tags.
