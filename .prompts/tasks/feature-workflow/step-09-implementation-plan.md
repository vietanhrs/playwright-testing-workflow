# Step 09 — Implementation and verification handoff

## Inputs

Approved design, reviewed tests, generated requirement-to-test map, and actual source layout.

## Outputs

Write `plan/{epic}/{feature-slug}-impl.md` using [the implementation template](assets/impl-seed-template.md).

## Procedure

Follow [the implementation guide](references/impl-seed-guide.md). Name concrete files, dependency order, change boundaries, test IDs, and commands with working directories and pass conditions. State any missing test coverage explicitly. Implementation must honor selector contracts and expected results. Validate, review, run, triage, and record the gate before release. No additional CLI or agent orchestration framework is required.

## Completion

Record source revisions, remaining questions, artifact paths, and actual approval status in the epic manifest. Follow [the workflow](README.md) for the next stage.
