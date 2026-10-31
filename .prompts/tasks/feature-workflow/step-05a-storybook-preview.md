# Step 05a — Required Storybook preview

## Inputs

Reviewed screen specifications, UX and shared design/component contracts. Use the project's
Storybook setup or adopt the runnable [example configuration](../../../examples/storybook/README.md).

## Outputs

- Runnable Storybook stories for every in-scope screen and meaningful UI state.
- `docs/{project}/features/design/storybook.md`, using
  [the preview template](assets/storybook-preview-template.md).
- A review record identifying the story source revision, preview/build command and checked states.

Storybook is the required preview, with stable story IDs and a screen/state map. Screenshots
may accompany the runnable stories as review evidence.

## Procedure

1. Follow [the Storybook guide](references/storybook-guide.md). Reuse components and semantic
   tokens; keep all §13 selectors and exact approved UI copy.
2. Define stories for initial/empty, loading, populated/success, validation/error and relevant
   permission/recovery states. Name deterministic fixture data and API behavior per story.
3. Map each screen/state to a story ID, story source, selector coverage, UX/UC source and review
   status. State unrendered or unverified scope explicitly.
4. Build and open the preview. Check required states, keyboard/focus behavior, responsive
   conditions and visible copy. Record what was actually checked.
5. Submit the **SRS + screen specifications + Storybook state matrix and preview** as one joint
   design package. Step 51 phase B can run alongside this work; it links the resulting story IDs.

A discovered behavior/selector gap is resolved in the screen specification first. The preview
is evidence of the design contract, not an authority for new business rules or a claim that a
live backend passed. Shared shell decorators and walkthrough stories are optional.
