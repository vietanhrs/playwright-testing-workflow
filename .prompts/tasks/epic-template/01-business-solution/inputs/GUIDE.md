# Input guide — Business solution

Copy this stage into `docs/{project}/epics/{epic}/` only when relevant. These instructions use
repo-relative source paths so the copied workspace does not depend on its original location.

## Inputs

Research evidence, approved objectives, actors, scope constraints and relevant existing capabilities.

Read `inputs/index.md` first. Preserve source file, type, revision/date, provenance and approval
status. A type maps to `.prompts/tasks/feature-workflow/references/read-{type}.md`; leave type
blank for evidence without a dedicated reader. Do not list GUIDE/PUBLISH instructions as source
requirements. Output prose is English; retain source locations when translating evidence.

## Procedure and outputs

Read `.prompts/tasks/feature-workflow/step-02-business-solution.md` and the active templates from
`.prompts/tasks/feature-workflow/CATALOG.md`.

Use the business solution template. Write the canonical solution at docs/{project}/features/bs/{module}.md; link it from the epic. Describe alternatives and expected outcomes without prescribing application internals. This optional analysis feeds the BRD.

For every unresolved question, record evidence, impact, owner role and resolution status in
`docs/{project}/quality/srs-review/srs-review.md`. Use its canonical BA review template. A
stakeholder answer needs decision provenance; observed behavior does not approve a requirement.

Update the local epic `index.md` with exact artifact paths and actual approval status. Approval
is a recorded responsible-owner decision, not the result of document generation.

## Formula handling

Read `inputs/formulas.md` directly when calculations are in scope. Keep formula IDs stable;
record units, input provenance, output precision, boundary/error cases and affected rule IDs.
An unreferenced or ambiguous formula is a shared review question. Do not silently redefine a
calculation in a screen, fixture or test.
