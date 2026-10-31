# Epic manifest — {epic}

Project: {project} · Scope: {feature slugs} · Responsible owner role: {role}

This manifest locates canonical documents and their actual approval status. Copy the epic
workspace to `docs/{project}/epics/{epic}/`, resolve placeholders and keep requirement/design
artifacts at their canonical project paths. Input evidence may live in epic `inputs/`; derived
research may live in `outputs/`. Link the BRD/SRS instead of making epic-specific copies.

## Rows

| Artifact | Gate | Owner | Status | Approval date |
|---|---|---|---|---|
| `docs/{project}/features/brd/BRD.md` | BRD scope | Business owner / BA | todo | |
| `docs/{project}/features/design/ux/{feature-slug}.md` | Design review | Design owner | todo | |
| `docs/{project}/features/design/screens/{screen}.md` | Joint design approval | Design owner | todo | |
| `docs/{project}/features/srs/SRS.md` | Joint design approval | Business owner / BA | todo | |
| `docs/{project}/features/design/storybook.md` | Joint design approval | Design owner | todo | |
| `docs/{project}/contracts/api-contract.md` | Test implementation readiness | Contract owner | todo | |
| `docs/{project}/quality/srs-review/srs-review.md` | Shared decisions | BA | todo | |
| `docs/{project}/quality/spec-review/charter.md` | Test design | Test analyst | todo | |
| `docs/{project}/quality/spec-review/risk-map.md` | Test design | Test analyst | todo | |

## Row rules

The repository's `scripts/validate-epic-manifest.py` checks structural status/date/path rules.

- One row per artifact file, with a repo-relative path. No directory, glob, anchor or duplicate path.
- Status is `todo`, `draft`, `approved` or `superseded`.
- Approval date is a real ISO `YYYY-MM-DD` date only for `approved` or `superseded`; leave it empty otherwise.
- Approved/superseded artifact files must exist. Future todo/draft destinations need not exist yet.
- Keep placeholders as todo in this template; resolve them when instantiating. Add one row per
  actual screen/UX file. Shared product files appear once even when they contain several features.
- A generated artifact or passing test does not approve a requirement. Only record approval
  supported by the responsible review decision and named source revision.

## Sequence and approval record

Approve BRD scope first. Draft UX and screens, then SRS and required Storybook stories in
parallel. Record one joint approval covering SRS + all in-scope screens + Storybook preview.
API contract design/adoption begins after that approval, alongside the BDD charter/scenarios,
and is ready before API-dependent steps. When no API applies, record N/A with a reason in
`contracts/api-contract.md` rather than fabricating an OpenAPI document.

| Decision | Source revisions / feature scope | Responsible role | Date | Evidence |
|---|---|---|---|---|
| BRD scope | {revision and scope} | {role} | {actual date when approved} | {review reference} |
| Joint design | {SRS, screens, preview map and story revision} | {roles} | {actual date} | {review reference} |
| API test boundary | {contract revision / N/A reason; mocked/live/none} | {role} | {actual date} | {decision reference} |

## Test artifact handoff

Add file rows for adopted API schemas, feature files, generated `quality/spec-review/{feature-slug}/tc-map.md`,
coverage assessment and BDD review when their exact paths are known. Record execution run IDs,
result/evidence paths and review decisions in the run report. Generated execution evidence may
remain untracked; do not mark a nonexistent report file approved in this manifest.

The testing sequence is charter/risk map → Gherkin → TypeScript steps and Page Objects →
validation/traceability/coverage → BDD review → Playwright execution → evidence. Keep requirement
coverage and actual execution separate. A frontend test result is not a release authorization.
