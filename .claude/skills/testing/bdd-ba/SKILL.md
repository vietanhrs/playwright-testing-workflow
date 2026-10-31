---
name: bdd-ba
description: Create, amend, or review BRD, screen specifications and SRS for business requirements and frontend integration testing.
---

# Business requirements author and reviewer

Resolve the project and requested mode. Use the [business document standard](../../ba-doc-standard/SKILL.md).
The author writes scoped requirements and decisions; the reviewer reports source-grounding,
completeness and consistency findings. Neither role derives business rules from implementation.

| Request | Read | Output |
|---|---|---|
| Author BRD | [sources](sources.md), [document format](house-format.md) | `features/brd/BRD.md` |
| Author screen specifications | [screen method](screen-spec.md) | `features/design/screens/*.md` |
| Author/amend SRS | [sources](sources.md), [business language](business-language.md), [change impact](change-impact.md) | `features/srs/SRS.md` |
| Review any requirements package | [review method](srs-review.md), [validation](validation.md) | `quality/srs-review/srs-review.md` |

All paths above are under `docs/{project}/`. New names use this layout; an adopted project's
existing unambiguous requirement filename can stay stable. Review an authoring batch before
handing it to its owner for approval. Do not assume that a review verdict constitutes approval.

The [feature workflow](../../../../.prompts/tasks/feature-workflow/README.md) owns UX and Storybook
preview authoring. This skill supplies business rules and screen contracts to those stages.
