# Input guide — Business research

Copy this stage into `docs/{project}/epics/{epic}/` only when relevant. These instructions use
repo-relative source paths so the copied workspace does not depend on its original location.

## Inputs

Customer statements, research questions, dated market evidence and any sizing assumptions.

Read `inputs/index.md` first. Preserve source file, type, revision/date, provenance and approval
status. A type maps to `.prompts/tasks/feature-workflow/references/read-{type}.md`; leave type
blank for evidence without a dedicated reader. Do not list GUIDE/PUBLISH instructions as source
requirements. Output prose is English; retain source locations when translating evidence.

## Procedure and outputs

Read `.prompts/tasks/feature-workflow/step-01-business-research.md` and the active templates from
`.prompts/tasks/feature-workflow/CATALOG.md`.

Use the customer/market/sizing templates matching the evidence. Put research in this stage’s outputs and record sampling limits, confidence and missing evidence. Research informs BRD scope; it does not substitute for BRD approval.

For every unresolved question, record evidence, impact, owner role and resolution status in
`docs/{project}/quality/srs-review/srs-review.md`. Use its canonical BA review template. A
stakeholder answer needs decision provenance; observed behavior does not approve a requirement.

Update the local epic `index.md` with exact artifact paths and actual approval status. Approval
is a recorded responsible-owner decision, not the result of document generation.
