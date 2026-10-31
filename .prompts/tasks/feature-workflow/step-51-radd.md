# Step 51 — Requirements analysis in two phases

Use the canonical [BRD](../../../.claude/skills/ba-doc-standard/templates/brd-template.md),
[SRS](../../../.claude/skills/ba-doc-standard/templates/srs-template.md) and
[SRS review](../../../.claude/skills/ba-doc-standard/templates/srs-review-template.md) templates.
[The BA standard](../../../.claude/skills/ba-doc-standard/SKILL.md) owns their structure and checks.

## Phase A — BRD

Read approved business evidence or Step 50 outputs. If there is no source for a necessary fact,
record the question instead of inventing it. `bdd-ba` authors or amends
`docs/{project}/features/brd/BRD.md`: objectives, scope, actors/stakeholders, constraints, risks
and measurable success criteria. Keep identifiers stable and cite decisions.

Run the BA validation, then a separate BA review. Resolve blocking questions and obtain the
business owner's BRD approval before [Step 04 UX](step-04-ux-design.md). Record the approved
revision. This phase does not produce the final SRS.

## Phase B — SRS

After UX and screen specifications exist, `bdd-ba` authors or amends
`docs/{project}/features/srs/SRS.md`. Step 05a may produce Storybook stories in parallel.

Define use cases, actors, pre/postconditions, main/alternate/exception flows, acceptance criteria,
field constraints, permissions, process/state diagrams, business rules and measurable NFRs.
Each UC links the applicable screen and Storybook story/state; selector definitions stay in
screen §13. Define rules once and reference their IDs from use cases. Preserve retired IDs
and source history; distinguish approved target behavior from observed behavior.

Run the BA validation and a separate review. All open questions and mechanical/content fixes
join the single product report `docs/{project}/quality/srs-review/srs-review.md`. Review findings
must cite source evidence. Missing preview/design evidence remains an approval gap.

Complete one **joint approval of SRS + screen specifications + Storybook preview** at named
revisions. This is the handoff to [BDD authoring](step-06-e2e-test-cases.md) and
[API contract design/adoption](step-07-api-design.md). Existing approved SRS documents are
adopted in place after checking these links and scope; do not rewrite or duplicate them merely
because they predate this sequence.
