# Component — {component-slug}

Status: Draft · Owner role: {role} · Revision/date: {revision / YYYY-MM-DD}

## Purpose and sources

[Responsibility; approved UX/screen/UC/BR references. Exclusions and unresolved decisions.]

## Callers and composition

| Screen / component | Purpose | Parameters / owned state |
|---|---|---|
| {source path and anchor} | {purpose} | {contract} |

## Inputs and observable outputs

| Prop / callback / event | Type / allowed values | Default / required | Observable behavior |
|---|---|---|---|
| {name} | {contract shape} | {rule} | {user-visible result or emitted event} |

## State ownership and transitions

[Separate component-owned state from parent-owned state. Link delegated contracts.]

| State | Trigger / guard | Next state | Visible result / emitted event |
|---|---|---|---|
| {state} | {event and condition} | {state} | {approved result} |

Include loading, empty, invalid, disabled, success, error and recovery when applicable. Specify
invariants and forbidden transitions; do not assume shared submission behavior exists.

## Display, interaction and accessibility

[Layout and semantic tokens; labels; validation timing; keyboard/focus; dismissal and return
focus; responsive behavior; assistive-technology feedback. Cite shared design rules.]

## Selectors and Storybook states

| Element / state | `data-testid` or reference to screen §13 | Story ID | Fixture / expectation |
|---|---|---|---|
| {element/state} | {stable selector; mark proposed values TARGET} | {story ID} | {expected behavior} |

Use `docs/{project}/features/design/storybook.md` as the preview index. SRS and tests
reference the component's existing selector contract rather than inventing alternate IDs.

## Tracking and dependencies

[Approved event/payload contracts, or N/A with a reason. Shared components, design tokens and
API contract references where applicable. No credentials or private data in examples.]

## Review

[Open issues, reviewer role, source revisions, story evidence and actual approval status.]
