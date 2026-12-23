# Write the first Gherkin inputs

Use this guide when the desired behavior is known but `.feature` files have not been written.
The [bdd-feature-writer skill](../.claude/skills/testing/bdd-feature-writer/SKILL.md) supports
**author** mode for creating the first scenarios and **normalize** mode for existing Gherkin.
You can follow the same instructions manually.

This is optional input preparation before the [seven-stage automation workflow](../.prompts/tasks/feature-workflow/README.md).
Its first automation input remains Gherkin. A user story, acceptance notes, explicit behavior
request, or owner decision is enough; no BRD/SRS, UX, Storybook or technical design is required.

## What to supply

Describe the actor, starting state, action and expected observable outcome. Include any known
permission, boundary, validation, failure or recovery rules relevant to the requested scope.
Reference an existing API contract only when technical assertions or mocks depend on it.

For example, this behavior is sufficient to author the basic template:

> When a visitor submits a blank request title, show the required-title error, show no success
> confirmation, and send no request to the service.

Missing expected outcomes become precise questions for the scenario owner. Draft the known
cases and record unresolved cases in the scenario-review ledger when needed. Do not fill gaps
from the current application, invented policies, generic best practices or an AI-generated
scenario's own wording. Clear supplied intent does not need a new blanket human sign-off.

## Formats and reusable templates

The [canonical Gherkin rules](../.claude/skills/testing/_shared/gherkin-style.md) define required
format, supported tags, IDs, Examples, optional metadata and review responsibilities.

| Resource | Purpose |
|---|---|
| [Scenario template](../.prompts/tasks/feature-workflow/assets/scenario-template.feature) | One precondition/action/outcome example |
| [Scenario Outline template](../.prompts/tasks/feature-workflow/assets/scenario-outline-template.feature) | The same behavior with distinct data rows and concrete TC IDs |
| [Authoring procedure](../.claude/skills/testing/bdd-feature-writer/write-first-input.md) | AI workflow for converting supplied behavior into first inputs |
| [Journey guidance](../.claude/skills/testing/bdd-feature-writer/write-e2e-feature.md) | Multi-step or multi-actor scenarios selected with `@e2e` |
| [Existing runnable features](../tests/e2e/features/example/requests/submit-request.test.feature) | Worked examples including live and mocked API boundaries |

Templates contain synthetic illustrative behavior, not requirements for your application.
Replace that behavior using your actual inputs, choose unique IDs, and save the resulting files
under `tests/e2e/features/<project>/<scope>.test.feature`. The templates themselves are outside
the active test suite. New steps do not need implementations yet.

```gherkin
# scope: request-validation
Feature: Require a title before submitting a request

  @TC-REQUEST-101 @ui
  Scenario: Reject a blank title
    Given the request form is open
    When I submit a request titled ""
    Then the title is required and no request is confirmed
    And no request has been sent to the service
```

Use one behavior per scenario and concrete outcomes. A broad phrase such as "it works correctly"
does not tell the step writer what to assert. Do not include CSS selectors, Playwright calls,
implementation details or arbitrary sleeps in Gherkin. Reuse existing vocabulary only when its
meaning matches; missing expressions become work for the step writer.

## Verification before step implementation

After installing repository dependencies and placing your authored files under the active feature
folder, run this from the repository root:

```bash
npm run gherkin:check
```

This invokes `validate:tcid` and `validate:feature` across the active feature tree. It checks
parsing, identity, classification, presence of a Then, and applicable source/contract references.
It requires neither a browser nor matching step definitions. It can still report invalid inputs
in another active feature file; it is not a project-only filter.

| Verification type | What it checks |
|---|---|
| Code/script | Syntax, supported ID/tag structure, duplicate IDs, Outline row identity and supplied reference consistency |
| AI review | Meaning matches the original behavior, outcomes are observable, actors/data/branches remain accurate, Examples placeholders are complete, and no business rules were invented |
| Human verification | Resolves missing or conflicting intended behavior; can also perform the semantic review directly |

Script success does not approve business behavior. Preserve the source notes/revision or intake
copy and report authored scope plus unresolved questions. Review meaning independently before
treating newly authored outcomes as acceptance criteria. Later stage 5 also reviews the actual
assertions against those outcomes. This review handoff is procedural, not an enforced CLI lock.

Once input checks pass, send the `.feature` files to stage 1. Missing bindings remain explicit
stage-3 implementation work. Full `npm run check`, BDD generation, coverage and browser runs are
later checks; they are expected to reject unimplemented selected steps. Do not hide new cases
with exclusion/skip tags or weaken a Then merely to pass an early check.

## Prompt for the authoring agent

```text
Use bdd-feature-writer in author mode for <project> / <scope>.
Read its skill and the canonical Gherkin rules, then turn the behavior below into
.feature files under tests/e2e/features/<project>/.
Preserve the supplied intent. Use unique TC IDs and concrete Given/When/Then outcomes.
Use Scenario Outlines only for the same behavior with different data.
Do not invent rules, limits, messages or permissions. Record unresolved questions
and continue with cases whose expected outcomes are known.
Run npm run gherkin:check; missing step definitions are later implementation work.
Return authored paths, source behavior, TC IDs, check results and open questions.
Do not implement the application or Playwright steps in this authoring task.

Supplied behavior:
<actor, initial state, action, expected outcomes, known constraints and relevant contracts>
```
