---
name: feature-workflow
description: Author or adopt approved business requirements, UX and screen contracts, a required Storybook preview, and frontend API contracts; hand them to traceable Playwright integration tests. Use when creating or updating these artifacts or coordinating their approval and BDD handoff.
---

# Feature workflow

Read [the workflow](../../../.prompts/tasks/feature-workflow/README.md). Resolve project,
epic and feature scope, then load the active instruction and its templates from
[the catalog](../../../.prompts/tasks/feature-workflow/CATALOG.md). Keep drafts, observed
behavior and approved requirements distinct. Use the
[epic manifest](../../../.prompts/tasks/epic-template/index.md) to track actual approvals.

## Order and handoffs

1. Approve the BRD and scope before UX. Use the canonical
   [BA standard](../ba-doc-standard/SKILL.md) for BRD/SRS structure and review.
2. Specify journeys/states, then screens/components and selector contracts.
3. Author SRS and required Storybook stories in parallel from the screen design. Record
   story IDs and all required states. Obtain one joint SRS + screens + Storybook approval.
4. Run `bdd-spec-analyst` for the product charter, risk map and shared decision cards, then
   `bdd-feature-writer` for sourced Gherkin scenarios.
5. Design or adopt the frontend API contract after joint approval, alongside BDD authoring.
   It and the mocked/live policy must be ready before API-dependent step implementation;
   record N/A with a reason if the feature has no API.
6. Run `bdd-step-writer`, validation/map/coverage generation, `bdd-reviewer`, then `bdd-runner`.
   Keep requirement coverage, assertions and actual execution evidence distinct.

Use the [path guide](../../../.prompts/tasks/feature-workflow/references/path-rule.md).
Existing approved documents may be adopted at their recorded paths after checking the same
contracts; never create competing copies. Optional shell decorators and walkthrough stories
belong in Storybook. Application technical design, development and release are outside this
workflow. External publication or messaging needs user authorization.
