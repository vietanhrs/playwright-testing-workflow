<!-- Template Reference: Screen-spec | Version: 2.0 -->
<!-- Requires an approved UX Spec (Step 04) for the same feature before writing this. -->

# Screen: [ScreenName]

---

## Metadata

| Field   | Value          |
|---------|----------------|
| Status  | DRAFT          |
| Epic    | [Epic ID]      |
| Feature | [Feature Name] |
| Author  | [Author Name]  |
| Date    | DD.MM.YYYY     |

---

Omit a section below only if it genuinely does not apply — mark it `N/A` with one sentence
explaining why, rather than dropping it silently. See
[references/screen-guide.md](../references/screen-guide.md) for the full authoring rules.

## 1. Purpose

[One paragraph: what the screen does and what it owns.]

## 2. Dependencies

| Spec / component file | Why it's needed |
|---|---|
| [path] | [reason] |

## 3. Inputs

> Component specs only — omit for top-level screens that own their own data.

| Prop / token / callback | Type | Description |
|---|---|---|
| | | |

## 4. Component Usage

> One props table per shared component referenced (from the shared-component audit).

### [ComponentName]

| Prop | Type | Value / Source |
|---|---|---|
| | | |

## 5. Acceptance Criteria

- [ ] [Criterion — grouped by theme, covers all states and edge cases from the UX spec]

## 6. State Machine Spec

> **State = display state of a widget, NOT of the screen.** A screen normally has multiple
> state machines — one `####` subsection per stateful widget. Only declare a machine when
> the widget has more than 3 states AND gates a business invariant; skip/mark `N/A`
> otherwise (see [references/screen-guide.md](../references/screen-guide.md) §3).
>
> **Widget name here must exactly match the widget's subsection name in §7.**

#### [WidgetName]

State machine for `[WidgetName]` — display state of this widget only. Layout: see §7
`#### [WidgetName]`.

##### States

| State | Data carried | Note |
|-------|---------------|------|
| `Loading` | — | |
| `[WidgetName]Loaded` | _(list fields)_ | |
| `Error` | message | |

##### Events

| Event | Trigger | Kind |
|-------|---------|------|
| `ScreenOpened` | page mounts | system |
| `[DataReceived]` | API response arrives | system |
| `ApiErrorReceived` | API call fails | system |

> **User events** — imperative past-tense: `UserClickedX`, `UserSubmittedY`.
> **System events** — noun-phrase form: `DataReceived`, `ErrorReceived`.

##### Transitions

| Current state | Event | Next state | Notes |
|---|---|---|---|
| `Loading` | `[DataReceived]` | `[WidgetName]Loaded` | populate display data |
| `Loading` | `ApiErrorReceived` | `Error` | |

<!-- Repeat #### [WidgetName] block per stateful widget. -->
<!-- If no widget has > 3 states gating a business invariant, delete the block above and mark:
## 6. State Machine Spec — N/A (rationale: no widget on this screen has > 3 states gating a business invariant) -->

> **Data-change filter.** Include only transitions that mutate business data or trigger a
> side-effect (API call, navigation, form submission). Omit pure UX transitions — hover,
> focus, tooltip open/close, presentational expand/collapse — document those in §8 instead.
>
> **SubmitFlow handoff.** If the screen submits data, the state machine stops at the trigger
> state (e.g. `ReadyToSubmit`). Do not redeclare Submitting/Success/Error — those belong to
> the shared submit-flow component. Declare only the trigger event and payload.

## 7. Display Rules

### Layout

[Visible regions + render order.]

### State display

[State → what the user sees. One row/entry per state declared in §6.]

### Responsive

> Read the UX Spec's Platforms section first. Desktop-only / mobile-only → mark `N/A` +
> rationale. Flexible / not specified → enumerate breakpoints below, naming them from
> `docs/{project}/components/design.md`'s `## Breakpoints` section — never an inline pixel
> value (see [references/screen-guide.md](../references/screen-guide.md) §7).

| Breakpoint | Layout change |
|---|---|
| Mobile | |
| Tablet | |
| Desktop | |

#### [WidgetName]

| Row / Field / Column | Display meaning | Kind · Variant |
|---|---|---|

### Business calculation contract

> Only if the product maintains a metric catalog (`docs/{project}/formulas/`). Otherwise
> mark `N/A — product has no metric catalog yet`.

| Screen field / API field | Business meaning | Metric ID | Formula implementation | Number format |
|---|---|---|---|---|
| | | `M-...` | `docs/{project}/formulas/Formula.<Module>.<Source>.md#formula-m-...` | |

### CTA labels

| Condition | Label | Enabled? |
|---|---|---|
| | | |

### Global context reactions

> Only if this screen reacts to state owned outside it (e.g. a global auth/session change).
> Otherwise mark `N/A`.

| Global context update | Screen reaction |
|---|---|
| | |

## 8. Interaction Rules

[How each user gesture/input behaves; truncation, dismiss, toggle rules; pure-UX transitions
filtered out of §6.]

## 9. Number Formatting

See `docs/{project}/components/design.md` (Typography — Numbers, dates, currency).
[Add a pointer to any relevant specific rule; do not define format rules inline.]

## 10. Design Tokens

> Semantic role names only (e.g. "sale price", "card background") — never raw token names
> (`color.*`, `font.*`, `radius.*`) outside this section.

| Element | Semantic token |
|---|---|
| | |

## 11. Platform Notes

> When platforms differ (web / android / ios). If identical (or the product ships one
> platform only), mark `N/A`.

| Platform | Difference |
|---|---|
| | |

## 12. Contracts

> Embedded/shared components only. Invariants the component must never violate.

- [e.g. "must not own route logic", "read-only"]

## 13. Component Selector Matrix (`data-testid`)

> Mandatory for web. Mobile: `N/A`. Immutable, stable, kebab-case, business-keyed (name the
> element by its role in the business flow, not by its visual style or position) — see
> [references/screen-guide.md](../references/screen-guide.md) §8. This matrix is the
> contract Gate 3 implementation and Gate 2 test steps both build against; neither invents
> its own testids.

| Element | Category | `data-testid` | Dynamic suffix / notes |
|---|---|---|---|
| | Interactive / CTA | | |
| | Form input | | |
| | Reactive data node | | |
| | Layout state | | |

## 14. Tracking Event Matrix

> Mandatory for web (analytics = the product's tracking layer, if it has one). Mobile:
> `N/A` (mobile SDK, own matrix). If this screen/component fires no tracking event of its
> own, mark `N/A` + one sentence why. Anchor every row to a `data-testid` from §13. Enum
> tokens only (no free text); a dynamic part is a template function (e.g. `Swap{A}{B}`). At
> most 3 tables — Screen view · Click / interaction · Error/Alert — plus a note.

### Screen view (enter/exit as a pair)

| Transition | exit | enter | fired when |
|---|---|---|---|

### Click / interaction

| `data-testid` (§13) | screenName | regionName | contentName | target | transition? | payload fields |
|---|---|---|---|---|---|---|

### Error / Alert (if fired)

| Trigger | errorSource / alertType | apiCall | payload fields |
|---|---|---|---|

## 15. Heuristic Check

> One row per usability heuristic. See [references/screen-guide.md](../references/screen-guide.md)
> §Heuristic Check for how each maps onto a text-only spec. `N/A` on #8 always applies (visual
> judgment, not assessable at spec stage). `N/A` on #10 requires stating which of the two
> reasons applies (genuinely not needed vs. deferred — log deferrals to the help backlog).

| # | Heuristic | Pass / N/A / Gap | Justification |
|---|---|---|---|
| 1 | Visibility of system status | | |
| 2 | Match system/real world | | |
| 3 | User control/freedom | | |
| 4 | Consistency/standards | | |
| 5 | Error prevention | | |
| 6 | Recognition not recall | | |
| 7 | Flexibility/efficiency (shortcuts) | | |
| 8 | Aesthetic/minimalist | N/A | Visual judgment — not assessable at spec stage |
| 9 | Error recovery | | |
| 10 | Help/documentation | | |

---

## Appendix & References

| Document Type | Name / Link                | Notes                  |
|----------------|-----------------------------|--------------------------|
| UX Spec        | [Link to corresponding UX Spec] | Step 04 — mandatory |
| Epic Tracker   | [Link to epic ticket]      | Original ticket for the feature |
