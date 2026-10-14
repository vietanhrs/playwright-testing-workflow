# Screen specification guide

The local [screen template](../assets/screen-template.md) is the canonical 15-section contract.
No external process repository is needed.

## Component audit

Read existing component specs and the project's design rules. Reuse, extend, or create each
component deliberately; record dependencies and shared versus screen-owned state. For an existing
application, read its actual source for literal UI copy and existing selectors. Keep observed
behavior and approved target behavior distinct. Discrepancies become issues, not silent rewrites.

## State machines

Model a widget when its states or transitions affect a business invariant. List current state,
event, guard, next state, visible outcome, and side effect. Include forbidden transitions,
loading/error/recovery, authentication changes, and duplicate submission. Simple purely visual
interactions belong in interaction rules. A shared submit component may own submitting/success/error
only when that component and its contract actually exist; otherwise specify them on the screen.

## Display and interaction rules

Cover every UX state. Specify exact copy, visibility, enablement, formatting, empty values,
validation timing, keyboard behavior, focus, dismissal, and data changes. Name responsive
breakpoints from project design rules. Link any calculation to its requirement or formula.
Do not embed API implementation details or unapproved business rules.

## Selector contract

Section 13 lists interactive controls, form inputs, reactive values, and state containers.
Use stable, kebab-case, business-meaningful `data-testid` values. Dynamic suffixes use stable
entity IDs, never row position or translated text. Record accessible roles and labels where useful.
Tests and implementation consume this matrix. Renaming a selector requires updating the contract,
mockup, implementation, and tests in the same reviewed change.

## Tracking and usability

Section 14 is optional when no analytics layer exists; record N/A explicitly. Where used, tie
tracking events to selector IDs and document trigger/payload without sensitive data.
Section 15 checks status visibility, familiar language, undo/control, consistency, prevention,
recognition, keyboard efficiency, visual simplicity, recovery, and help. Give evidence or a gap.

## Registries

Maintain a screen index, component design rules, keyboard shortcut registry when shortcuts exist,
and a help backlog when help is deferred. Reference paths are project destinations:
`docs/{project}/screens/_index.md`, `docs/{project}/components/design.md`,
`docs/{project}/shortcuts/_index.md`, `docs/{project}/screens/_help_backlog.md`.
A reusable drawer/modal has its own spec with callers and parameters. See the
[mockup guide](mockup-guide.md) before the combined design review.
