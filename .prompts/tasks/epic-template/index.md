# Test epic manifest — {epic}

Project: {project} · Scope: {feature/TC IDs} · Responsible owner: {role}

Optional coordination manifest for scenarios and their automation. Use
[the first-input guide](../../../docs/GHERKIN-AUTHORING.md) when scenarios still need authoring. Copy to
`docs/{project}/epics/{epic}/index.md`. This does not create an upstream business/design workflow.

## Rows

| Artifact | Gate | Owner | Status | Approval date |
|---|---|---|---|---|
| `tests/e2e/features/{project}/{feature}.test.feature` | Scenario intake | Scenario owner | todo | |
| `docs/{project}/quality/spec-review/charter.md` | Scope readiness | Test analyst | todo | |
| `docs/{project}/quality/spec-review/scenario-review.md` | Decisions | Scenario owner / QA | todo | |
| `docs/{project}/quality/spec-review/risk-map.md` | Scope review | Test analyst | todo | |
| `docs/{project}/quality/spec-review/{scope}/tc-map.md` | Binding validation | Test author | todo | |
| `docs/{project}/quality/spec-review/{scope}/review.md` | Independent test review | Reviewer | todo | |

## Row rules

- One repository-relative file per row; no directory, glob, anchor, traversal or duplicate.
- Status: `todo`, `draft`, `approved`, or `superseded`.
- Approved/superseded files must exist and carry a real ISO `YYYY-MM-DD` approval date.
- Todo/draft rows have no approval date; resolve placeholders when instantiating.
- Record actual owner decisions, not inferred approvals from generation or test success.
- Add applicable existing contract and implementation files once their exact paths are known.

The [validator](../../../scripts/validate-epic-manifest.py) checks structure, not approval truth.
Record reviewed revisions and decision evidence below. Runtime evidence stays in its ignored run
directory; link run IDs in the report rather than approving nonexistent artifact files here.

## Review and run handoff

| Decision | Scope and input revision | Owner | Evidence |
|---|---|---|---|
| Scenario readiness | {TC IDs and feature revision} | {role} | {actual decision} |
| Test implementation review | {source/code/contract revisions} | {reviewer} | {review reference} |
| Execution | {exact command, target, boundary and run ID} | {runner} | {verified result reference} |

Follow all seven [workflow stages](../feature-workflow/README.md). Machine gate status remains
separate from document status and does not authorize release.
