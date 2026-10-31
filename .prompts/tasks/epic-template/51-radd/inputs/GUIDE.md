# Input guide — Requirements analysis

Copy this stage into `docs/{project}/epics/{epic}/` only when relevant. These instructions use
repo-relative source paths so the copied workspace does not depend on its original location.

## Inputs

Phase A: business evidence and strategy findings. Phase B: approved BRD scope, UX and screen designs; Storybook stories progress in parallel.

Read `inputs/index.md` first. Preserve source file, type, revision/date, provenance and approval
status. A type maps to `.prompts/tasks/feature-workflow/references/read-{type}.md`; leave type
blank for evidence without a dedicated reader. Do not list GUIDE/PUBLISH instructions as source
requirements. Output prose is English; retain source locations when translating evidence.

## Procedure and outputs

Read `.prompts/tasks/feature-workflow/step-51-radd.md` and the active templates from
`.prompts/tasks/feature-workflow/CATALOG.md`.

Use only the canonical BA-standard BRD/SRS templates. Write docs/{project}/features/brd/BRD.md and features/srs/SRS.md, not copies under this epic. Approve BRD before UX. After screens, refine SRS while creating required Storybook stories; jointly approve SRS, screens and Storybook before BDD/API design.

For every unresolved question, record evidence, impact, owner role and resolution status in
`docs/{project}/quality/srs-review/srs-review.md`. Use its canonical BA review template. A
stakeholder answer needs decision provenance; observed behavior does not approve a requirement.

Update the local epic `index.md` with exact artifact paths and actual approval status. Approval
is a recorded responsible-owner decision, not the result of document generation.
