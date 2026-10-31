# Author screen specifications

Read the [screen step](../../../../.prompts/tasks/feature-workflow/step-05-screen-ui-design.md),
[screen template](../../../../.prompts/tasks/feature-workflow/assets/screen-template.md) and
[screen guide](../../../../.prompts/tasks/feature-workflow/references/screen-guide.md).

Inventory screens from approved BRD scope and UX journeys. Write one specification per navigable
screen in `docs/{project}/features/design/screens/`; shared component contracts can be linked from
those specs. Fill the screen template's required sections, recording `N/A — reason` only when the
concern does not apply. Do not reconstruct a missing design from the live application.

Map behavior to acceptance criteria, transitions, display/interaction rules and error states.
Keep §13's `data-testid` matrix authoritative for the Storybook preview and Page Objects. A new
element receives a stable proposed selector; an adopted selector remains stable unless the screen
contract is intentionally changed. Record Storybook story/state IDs alongside the design states.

Storybook visualizes the specified states after the screen contract is drafted. Review empty,
loading, populated, validation, denied, failed and success states where applicable, including keyboard
and responsive behavior stated by the UX spec. Record conflicts before SRS/design approval.

Register screens in the design index and their story/state mapping in
`docs/{project}/features/design/storybook.md`. A screen without UX input
gets a QD question; a screen without a required Storybook state remains an incomplete design handoff.
