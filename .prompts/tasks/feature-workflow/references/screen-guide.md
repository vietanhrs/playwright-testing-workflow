# Screen specification guide

The [screen template](../assets/screen-template.md) is the canonical 15-section contract.
Draft screens after UX, then review them with the SRS and required Storybook preview.

## 1. Component audit

Read documented shared components and project design rules. Decide which components are reused,
extended or newly specified. Record callers, inputs and state ownership. An existing component
or selector inventory may provide observed facts, but observations do not approve behavior.
Use approved requirements/design decisions as the source of expected outcomes; discrepancies
join `docs/{project}/quality/srs-review/srs-review.md`.

## 2. Authoring order and source links

Read the approved BRD scope and UX states first. Populate all 15 screen sections, marking an
inapplicable section N/A with a reason. Draft SRS/Storybook links may initially be pending;
resolve UC/BR IDs and preview story IDs before joint approval. Avoid copying shared component
contracts into each caller. A reusable drawer/modal has its own spec and parameter list.

## 3. State machines

Model a widget whenever state or transitions affect a business invariant. Do not use a minimum
state count to omit a two-state permission or eligibility rule. List current state, event,
guard, next state, visible outcome and side effect. Include forbidden transitions, loading,
error/recovery, authentication changes and duplicate submission where applicable.

Widget names match §7 subsections. Pure visual interactions belong in §8. A shared submission
component may own submitting/success/error only when its documented contract exists; otherwise
specify those states on the screen. Every UX state has a display rule and preview evidence.

## 4. Display, tokens and interaction

Specify exact approved copy, visibility, enablement, empty values, validation timing, keyboard
behavior, focus, dismissal and data changes. Cite formatting rules and calculation definitions.
Use semantic design roles in prose and map them to tokens in §10. Do not introduce backend
implementation details or new business rules through a UI description.

## 5. Heuristic check

Record evidence for status visibility, familiar language, undo/control, consistency, error
prevention, recognition, keyboard efficiency, visual simplicity, recovery and help. Text drafts
can mark visual checks pending. The required Storybook review supplies story/state/viewport
references before joint approval. N/A needs a reason; deferred help needs an owner and issue.
A successful build alone does not establish visual, keyboard or accessibility quality.

## 6. Registries

Use the paths in [the path guide](path-rule.md). Maintain screen `_index.md` and shared
`features/design/components/design.md`. Where applicable, record shortcuts in
`features/design/shortcuts/_index.md` and deferred help in
`features/design/screens/_help_backlog.md`, relative to `docs/{project}/`.
These conditional registries are project artifacts, not extra approval gates.

## 7. Breakpoints

Name responsive breakpoints from the shared design rules and state layout changes, focus order,
content priority and supported viewport classes. If the feature supports one fixed viewport,
record that approved constraint; do not assume “desktop” means no resize behavior.
Record actual Storybook review viewports in the preview map.

## 8. Selectors

Section 13 lists interactive controls, form inputs, reactive values and layout/state containers.
Use stable, kebab-case, business-meaningful `data-testid` values. Dynamic suffixes use stable
entity IDs, never row positions or translated text. Record accessible roles/labels where useful.
Mark proposed selectors `[TARGET]` until confirmed. Stories, application bindings and tests
consume the same matrix; update the contract before a selector rename. A missing target binding
is a gap, not permission to weaken the expected outcome.

## 9. Tracking and preview

Section 14 is N/A when no tracking layer exists. Otherwise tie approved events to selector IDs
and document trigger/payload without sensitive values. Do not invent tracking requirements.
Use [the Storybook guide](storybook-guide.md) to map screens and states to runnable stories,
including empty/loading/error/recovery, permissions and responsive variants where applicable.
