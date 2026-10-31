---
name: ba-doc-standard
description: Author or review portable English business requirements, software requirements, decision reports, and test-charter documents for the frontend testing workflow.
---

# Business document standard

Use this standard when creating or reviewing the documents that supply frontend test expectations.
Business requirements establish outcomes and scope; UX, screen specifications and Storybook make
the proposed interface reviewable; the SRS records the approved behavior. The test charter derives
testable criteria without adding requirements. Keep all reusable content in English.

Use the template for the artifact being written:

| Artifact | Template | Instantiated location |
|---|---|---|
| Business requirements | [BRD](templates/brd-template.md) | `docs/{project}/features/brd/BRD.md` |
| Software requirements | [SRS](templates/srs-template.md) | `docs/{project}/features/srs/SRS.md` |
| Decisions and corrections | [SRS review](templates/srs-review-template.md) | `docs/{project}/quality/srs-review/srs-review.md` |
| Test readiness | [Charter](templates/charter-template.md) | `docs/{project}/quality/spec-review/charter.md#<feature-slug>` |
| Risk and exploratory work | [Risk map](templates/risk-map-template.md) | `docs/{project}/quality/spec-review/risk-map.md#<feature-slug>` |
| Approved conventions | [Conventions](templates/project-conventions-template.md) | `docs/{project}/quality/spec-review/project-conventions.md` |

Screen structure and selector naming are maintained in the
[screen template](../../../.prompts/tasks/feature-workflow/assets/screen-template.md).
The [workflow catalog](../../../.prompts/tasks/feature-workflow/CATALOG.md) locates UX,
Storybook, API-contract and test-report templates. Do not create competing copies of these standards.

For author/review behavior use [bdd-ba](../testing/bdd-ba/SKILL.md); for test readiness use
[bdd-spec-analyst](../testing/bdd-spec-analyst/SKILL.md). Mark missing information with a
decision reference, preserve assigned IDs, cite source sections and retain the reviewer/date of
real approvals. An illustrative example is never evidence of a production approval.
