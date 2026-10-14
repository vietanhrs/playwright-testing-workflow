# Step 05a — Design mockup: HTML or Storybook

## Inputs

Draft screen specs and shared component/design-system rules.

## Outputs

Create static files under `docs/{project}/mockup/screens/` or stories in the application story directory, with a repository manifest mapping screen -> state -> HTML path or story ID.

## Procedure

Render all required states and selectors. HTML and Storybook are alternative implementations of the same contract. Reuse shared assets/components. Do not invent behavior in a mockup; amend the screen spec first. Review accessibility, keyboard/focus behavior, responsive states, and exact copy. Submit screens and mockups together for Gate 1 approval. Follow [the mockup guide](references/mockup-guide.md).

## Completion

Record source revisions, remaining questions, artifact paths, and actual approval status in the epic manifest. Follow [the workflow](README.md) for the next stage.
