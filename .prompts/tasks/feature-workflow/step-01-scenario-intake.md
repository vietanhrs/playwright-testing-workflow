# 1. Gherkin intake and scope

Owner: [bdd-spec-analyst](../../../.claude/agents/bdd-spec-analyst.md).

Read the supplied feature files and their revision. Newly authored inputs include their source
behavior/acceptance notes and unresolved decisions. If only those notes exist, prepare Gherkin
with [the authoring guide](../../../docs/GHERKIN-AUTHORING.md) before intake. Resolve project/feature scope, selected TC
IDs, actor/session needs, browser matrix, environment, test data and supporting contracts.
Record the original outcomes before normalization. Preserve existing IDs and tag exclusions
with reasons; do not silently reduce the requested scope.

Create or update the project [charter](assets/charter-template.md) and record open questions in
the [decision ledger](assets/scenario-review-template.md) when needed. Add a [risk map](assets/risk-map-template.md)
when the scope has material risks; simple scopes can keep brief risk notes in the charter. Reuse existing conventions.
Identify missing or conflicting outcomes as owner questions. Existing requirements/design files
may answer a question, but authoring them is outside this stage.

Verify source readability, scope identity, API boundary and ownership of open decisions. Handoff:
source scenario inventory, selected cases, evidence references and blockers to [stage 2](step-02-scenario-validation.md).
