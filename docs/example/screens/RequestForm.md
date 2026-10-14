# RequestForm

Status: Illustrative example. UX: [submit request](../features/ux/submit-request.md).

## 1. Purpose

Collect a title and show validation or confirmation.

## 2. Dependencies

[SRS](../epics/request-v1/51-radd/outputs/SRS.md), [design rules](../components/design.md).

## 3. Inputs

N/A: top-level screen with local state.

## 4. Component Usage

Native label, text input, submit button, error alert, and status region.

## 5. Acceptance Criteria

UC-01 and UC-02 apply. No invalid submission may retain a previous confirmation.

## 6. State Machine Spec

Initial -> Invalid on blank submission; Initial/Invalid -> Confirmed on valid submission.
Confirmed -> Invalid on blank submission; Confirmed -> Confirmed on another valid submission.

## 7. Display Rules

Title label: `Title`. Button: `Submit request`. Error: `Title is required.`.
Confirmation: `Request submitted: {trimmed title}`. Error is hidden initially and after success.
Responsive behavior follows Compact/Wide design breakpoints.

## 8. Interaction Rules

Submit by click or keyboard. Blank input focuses the title and sets `aria-invalid=true`.
Success removes that attribute. Field length is capped at 80 characters.

## 9. Number Formatting

N/A: no numerical output.

## 10. Design Tokens

Primary action, page background, surface, foreground, error foreground.

## 11. Platform Notes

Web only. Keyboard and pointer use the same submission behavior.

## 12. Contracts

Validation and confirmation are mutually exclusive. No network calls or persistence.

## 13. Component Selector Matrix

| Element | data-testid | Accessible contract |
|---|---|---|
| Title | request-title | textbox named Title |
| Submit | request-submit | button named Submit request |
| Error | request-error | alert, associated with input |
| Confirmation | request-status | polite status |

## 14. Tracking Event Matrix

N/A: example has no analytics.

## 15. Heuristic Check

Status: explicit error/confirmation. Recovery: correct input and resubmit. Prevention: required
field and length constraint. Keyboard: visible label/focus and native submission. Help: field is
self-explanatory in this example. Visual review uses the separate mockup.
