# Step 05b — Optional Storybook journey walkthrough

Use this after screen stories exist when reviewers need to follow a multi-screen journey.
It is a Storybook composition of the required [preview](step-05a-storybook-preview.md), with no
additional approval gate. It does not replace individual state stories or frontend integration
test execution.

## Inputs and outputs

Read the approved BRD scope, UX journey, screen contracts and draft SRS use cases. Reuse screen
stories and the optional [shell decorator](step-04a-app-shell.md). Add journey stories in the
host Storybook workspace and register IDs in `docs/{project}/features/design/storybook.md`.
Use [the screen-flow template](assets/screen-flow-template.md) if the cross-screen transition
contract needs a separate artifact; link it from the preview map.

## Behavior and review

Keep the entry state, actions, guards, data handoff, back/cancel behavior and final outcomes
traceable to UX/screen/SRS sources. Use deterministic fixtures, documented context resets and
stable selectors. Cover relevant alternate/error/recovery paths. Do not add business rules or
simulate successful real-backend behavior without labeling the fixture boundary.

Record the actual story/build revision and review evidence. Any new behavioral question joins
the shared SRS review report; resolve it before joint design approval. The same journey can
later be exercised by Playwright with its declared Storybook or application test boundary.
