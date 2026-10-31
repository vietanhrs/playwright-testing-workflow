# Step 05 — Screen specifications

## Inputs

Approved BRD scope, reviewed UX, existing design-system/component documentation and any early
wireframes. An existing SRS may supply constraints; otherwise Step 51 phase B is written after
these screens. Business facts come from approved documents and decisions.

## Outputs

- `docs/{project}/features/design/screens/{screen}.md`, one per navigable screen.
- `docs/{project}/features/design/screens/_index.md`, one row per screen.
- Shared component specifications under `features/design/components/` where needed.

Use [the screen template](assets/screen-template.md), [screen guide](references/screen-guide.md)
and [component template](assets/component-template.md). Keep existing screen filenames stable;
new identifiers use kebab-case.

## Procedure

1. Audit documented components for reuse. Name screen-owned state and shared component state.
2. Fill all 15 screen sections: visible behavior, inputs, states/transitions, display and
   interaction rules, responsive behavior, keyboard/focus behavior, copy and usability gaps.
3. Define stable selectors in §13. Confirmed existing selectors retain their names. Proposed
   selectors include a `[TARGET]` note so tests cannot mistake them for already-rendered DOM.
4. Record required preview states and link them to the forthcoming Storybook state matrix.
5. Use `bdd-ba` author mode for the screen content, then a separate review pass. Record business
   gaps in the shared SRS review report; retain ownership for design issues requiring decisions.
6. Start Step 05a's Storybook preview and Step 51 phase B's SRS in parallel. Reconcile any
   disagreement in the owning source rather than changing a story or test alone.

Gate 1 finishes only when SRS, screen specifications and Storybook preview receive joint
approval at matching revisions. Selector renames require updating that contract and its consumers.
