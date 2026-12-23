# Gherkin format and rules

Use this contract for [writing first inputs](../bdd-feature-writer/write-first-input.md) and
normalizing existing features. Write English keywords and explanatory text, preserving supplied
domain terminology and exact localized interface values when they matter. The supplied intent
is the authoring authority; authored scenarios must not invent its expected outcomes.

## File and scenario structure

Store inputs at `tests/e2e/features/{project}/{area}/{feature-slug}.test.feature`; the area subfolder is optional.
The [Scenario template](../../../../.prompts/tasks/feature-workflow/assets/scenario-template.feature)
and [Outline template](../../../../.prompts/tasks/feature-workflow/assets/scenario-outline-template.feature)
show the supported format.

| Element | Writing rule |
|---|---|
| `Feature:` | Name one coherent capability; an optional short description supplies context |
| `Scenario:` | Describe a concrete example and its expected result |
| `Given` | Establish the actor, relevant state and preconditions |
| `When` | State the user/business action that exercises the behavior |
| `Then` | State an observable outcome that an assertion can disprove |
| `And` / `But` | Add details to the preceding state, action or outcome without hiding a new behavior |
| `Background:` | Optional shared preconditions; supported at Feature or Rule level |
| `Rule:` | Optional grouping of scenarios for one stated rule; do not invent a new rule by naming it |
| `Scenario Outline:` + `Examples:` | Reuse a behavior with explicit data variations and a concrete ID per row |

Keep selectors, executable code, fixed sleeps and low-level click recipes out of Gherkin.
Use business/user actions and observable results. Avoid vague Then statements such as "works"
or "is correct". Prefer one meaningful action/outcome flow per scenario; a supplied recovery
journey can contain multiple action/outcome pairs. Exact limits, messages and error outcomes
need supplied intent or an applicable contract, not guesses.

## Identity and selection: harness requirements

- Put exactly one globally unique TC tag on each Scenario or Outline: `@TC-<MODULE>-<NNN>`. The exact parent pattern is `TC-[A-Z0-9]+-[0-9]{3,}`; for example `TC-REQUEST-101`.
- Use exactly one effective `@ui` or `@fn`. Feature/Rule tags are inherited, so do not duplicate an inherited classification on a scenario. See [classification](ui-fn-classification.md).
- An Outline title contains `<tcid>`. Each Examples table has a `tcid` column and at least one row. Each row ID extends the parent with one lowercase letter, such as `TC-REQUEST-102a` and `TC-REQUEST-102b`.
- All concrete row IDs and parent TC tags are globally unique. Preserve IDs when wording or implementation changes; document a migration mapping when an incompatible imported ID must change.
- Keep each TC tag on its Scenario or Outline. Selection, classification and boundary tags may be placed at Scenario, Feature or Rule level as applicable. **Do not use Examples-level tags:** the current inventory does not account for them.
- Resolve every Outline parameter in each relevant Examples table and preserve meaningful whitespace deliberately. Gherkin trims table-cell padding; a visually blank cell does not represent a whitespace-only string. This semantic/data check requires review.

## Source and contract metadata

Optional file comments include `# scope: <feature-slug>`, `# source:` and an intake charter link.
When `# scope:` is absent, grouping uses the charter anchor or feature filename. Source comments
are descriptive context, not an approval gate. An explicit expected outcome needs no AC ID,
SRS reference or screen-design document. Retain valid adopted references when available.

An optional supplemental oracle citation uses a real path, anchor and exact source quote:

```gherkin
# oracle: docs/example/contracts/selectors.md#request-form-selector-binding ("Input, focus, value and 80-character limit")
```

Check that the quote actually supports the expected result. AI-authored Gherkin cannot be used
as independent proof of an expectation the author invented.

API-dependent expectations use the applicable existing contract. Choose one annotation for
the scenario; the following lines show alternatives:

```gherkin
# api_contract: docs/example/contracts/openapi.yaml operations=createRequest,getRequest
# api_contract: docs/example/contracts/openapi.yaml operation=createRequest response=503
```

For another format, use `# api_contract: <repo-path> adapter=manual review=<review-path>#<anchor>`
and record reviewed operations, shapes and outcomes there. Put scenario metadata comments
immediately above its tags/heading. The validator checks references and declared operation/status
existence; the reviewer checks applicability, mock fidelity and assertion meaning.

Mark service boundaries with `@mocked` or `@live-api`; they are mutually exclusive. A stubbed
scenario uses `@mocked @isolated`, declares its mocked response status, and discloses remaining
live dependencies. API-free scenarios do not need a fabricated API schema or annotation.

## Special scope tags

Playwright creates a separate browser context per test. `@isolated` expresses clean
authentication/setup; explicitly reset shared storage state when adopted. It does not prove
service-data isolation.

`@e2e` selects journeys; `@monkey` and `@usability` are optional separate scopes. Use
`@not-implemented` for explicitly identified unavailable behavior, not simply for a missing
step definition. Missing bindings are normal work for the step writer. `@out-of-scope` requires
`# scope-decision: <owner; reason; decision source>` and never contributes a passing result.
Do not use exclusion tags to hide requested work or unresolved expected outcomes.

A `@known-fail` has a `# known-fail:` issue reference and a title beginning with `🔴`.
Preserve its oracle; see [no fake pass](no-fake-pass.md) for strict gate behavior.

## Verify the first inputs

From `tests/e2e/`, run `npm run validate:tcid` and `npm run validate:feature`. They do not require
step definitions. They check parsing, IDs, required classification, a Then/Outcome step and
applicable metadata/references. They do not fully enforce all writing rules, bind every Outline
placeholder, prove observable meaning, or verify that an AI preserved the supplied intent.

AI or human review compares scenarios and Examples against the original behavior notes and
checks those semantic properties. Human owner decisions are needed for unresolved intent,
not as a mandatory sign-off for every clear scenario. Full bindings/type/execution checks
follow implementation in the seven-stage workflow.
