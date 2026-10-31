# Step 04 — UX specification

## Inputs

Approved BRD scope, business evidence/decisions, actor definitions and the target platform
from project context. An existing approved SRS is useful input; a newly authored SRS is not a
prerequisite because Step 51 phase B follows screen design.

## Output

`docs/{project}/features/design/ux/{feature-slug}.md`, using
[the UX template](assets/ux-template.md) and [the UX guide](references/ux-guide.md).

## Procedure

1. Cite the approved business objectives, actors and requirements driving the journey.
2. Define user goals and entry points; distinguish guest/authenticated and role-dependent flows.
3. Cover initial/empty, loading, success, error and relevant edge states. For each transition,
   name the trigger, guard, destination and visible feedback. Model recovery and cancellation.
4. Use a Mermaid state diagram and describe visible behavior without inventing controls or API
   details. Record exclusions and unresolved decisions.
5. Review the UX before screen design. Place unresolved business questions in the product's
   `quality/srs-review/srs-review.md`; do not turn assumptions into requirements.

Record sources, revision and review status in the epic manifest. Continue to Step 05.
