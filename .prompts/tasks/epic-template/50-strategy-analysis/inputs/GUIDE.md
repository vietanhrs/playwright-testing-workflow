# Input guide — Strategy analysis

Copy this stage into `docs/{project}/epics/{epic}/` only when relevant. These instructions use
repo-relative source paths so the copied workspace does not depend on its original location.

## Inputs

Problem statement, stakeholders, desired outcomes, existing approved requirements and constraints. Existing-system observation reports are optional evidence.

Read `inputs/index.md` first. Preserve source file, type, revision/date, provenance and approval
status. A type maps to `.prompts/tasks/feature-workflow/references/read-{type}.md`; leave type
blank for evidence without a dedicated reader. Do not list GUIDE/PUBLISH instructions as source
requirements. Output prose is English; retain source locations when translating evidence.

## Procedure and outputs

Read `.prompts/tasks/feature-workflow/step-50-strategy-analysis.md` and the active templates from
`.prompts/tasks/feature-workflow/CATALOG.md`.

Use the strategy template to record current/desired state, options, feasibility, assumptions and glossary in this stage’s outputs. Preserve the difference between observation and approved intent. Record questions in the shared SRS review report; do not create another question tracker.

For every unresolved question, record evidence, impact, owner role and resolution status in
`docs/{project}/quality/srs-review/srs-review.md`. Use its canonical BA review template. A
stakeholder answer needs decision provenance; observed behavior does not approve a requirement.

Update the local epic `index.md` with exact artifact paths and actual approval status. Approval
is a recorded responsible-owner decision, not the result of document generation.
