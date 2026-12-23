# Write the first Gherkin inputs

Use this author mode when the user supplies intended behavior, user stories, acceptance notes
or explicit decisions but has no feature files yet. Read the [writing guide](../../../../docs/GHERKIN-AUTHORING.md)
and [canonical format](../_shared/gherkin-style.md). Existing Gherkin uses [normalize mode](write-feature.md).

## Establish the behavior

Identify the actor, initial state, action, observable outcome and any stated input values,
permissions, limits or error behavior. Use the supplied request or notes as the authority;
existing contracts may supply their relevant technical expectations. No formal BRD/SRS is needed.

Retain a reference to the original request/notes in the handoff or intake record. An optional
`# source:` comment can locate a supplied document or decision; it is descriptive metadata,
not a mechanically verified approval. Do not create an extra source document for a simple,
clear request solely to satisfy a template.

If an outcome or policy is missing, record the precise question and affected behavior. Draft
unaffected scenarios now. Do not put guessed values, placeholder assertions or unresolved
alternatives into executable acceptance scenarios. Do not infer a requirement from a current
screen, API response, existing test, industry convention or template example.

## Author the scenarios

1. Select the project/feature slug and search existing TC IDs to avoid collisions.
2. Write to `tests/e2e/features/{project}/{area}/{feature-slug}.test.feature`; use the journey folder for an explicitly included `@e2e` flow.
3. Describe one understandable behavior per Scenario. Use Given for state, When for the action, and Then for a falsifiable outcome. Use And/But for related details.
4. Use Scenario Outline and Examples for the same behavior with meaningful data variations. Every row has a stable concrete ID; use separate scenarios for different rules or outcomes when clearer.
5. Add only metadata needed for identity, classification, scope and applicable API boundaries. Preserve domain vocabulary and supplied localized interface values while writing explanatory text and keywords in English.
6. Include stated negative, boundary, permission, recovery or journey cases. Propose missing cases separately when their expected outcome is not supplied; no arbitrary scenario quota applies.

Start from the [Scenario template](../../../../.prompts/tasks/feature-workflow/assets/scenario-template.feature)
or [Scenario Outline template](../../../../.prompts/tasks/feature-workflow/assets/scenario-outline-template.feature).
Their synthetic behavior is an illustration, not an adopting project's requirement. Replace
names, values, outcomes, scope and IDs deliberately.

Search [step vocabulary](../../../../tests/e2e/STEP-VOCABULARY.md) for wording with the same meaning.
New step wording is allowed: report missing bindings as work for stage 3. Do not weaken an
outcome to fit an existing step or add exclusion/skip tags merely because a binding is missing.

## Validate and hand off

From `tests/e2e/`:

```bash
npm run validate:tcid
npm run validate:feature
```

These input checks do not require step definitions. They check parseable structure, IDs,
classification and applicable references. They do not establish that every placeholder is
bound, every outcome is observable, or the author faithfully captured the supplied behavior.
Binding generation and complete automation checks follow step implementation.

Review the drafted scenarios against the original request/notes, including Examples values,
roles and failure outcomes. Use independent AI review, or a human reviewer when selected;
escalate unresolved intent to the scenario owner. Record what was reviewed and do not invent
an approval. There is no automatic business-approval gate in these scripts.

Handoff: feature paths and IDs, original behavior reference, actual validation results, missing
step expressions, applicable contract/fixture needs, and unanswered questions. The resulting
feature files enter [stage 1](../../../../.prompts/tasks/feature-workflow/step-01-scenario-intake.md).
