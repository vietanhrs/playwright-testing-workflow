# RequestForm

Status: illustrative. Sources: [SRS](../../srs/requests.md), [UX](../ux/submit-request.md),
[Storybook states](../storybook.md), [API mapping](../../../contracts/api-contract.md).

## 1. Purpose

Collect one request title and show validation, pending, confirmation or service failure.

## 2. Dependencies

The request service accepts valid titles. Storybook uses fixed synthetic preview states.

## 3. Inputs

Empty initial title. Synthetic titles supplied by tests. No account or private data.

## 4. Component Usage

Native label, text input, submit button, alert and polite status region.

## 5. Acceptance Criteria

UC-01 applies. Confirmation requires service acceptance. Invalid input sends no request.
Service failure retains the title and permits retry.

## 6. State Machine Spec

States and transitions follow the [UX](../ux/submit-request.md). A request in flight disables
submission. Each new attempt clears an earlier confirmation.

## 7. Display Rules

Label: `Title`. Action: `Submit request`. Blank error: `Title is required.`.
Pending: `Submitting…`. Confirmation: `Request submitted: {trimmed title}`.
Service error: `Unable to submit. Try again.`. Error is hidden initially and after success.

## 8. Interaction Rules

Blank submission focuses the title and sets `aria-invalid=true`. A valid attempt removes
that attribute. Input has an 80-character limit. Pointer and keyboard submission share the form.

## 9. Number Formatting

N/A: no numerical output.

## 10. Design Tokens

Primary action, page background, surface, foreground and error foreground. Layout fits a
narrow viewport without changing the fields or validation rules.

## 11. Platform Notes

Web with pointer and keyboard input. Browser/platform extensions are configured on adoption.

## 12. Contracts

Use [createRequest and getRequest](../../../contracts/openapi.yaml) for live integration.
The [API-to-UI map](../../../contracts/api-contract.md) distinguishes service outcomes from display rules.
Storybook submission never calls this API.

## 13. Component Selector Matrix

| Element | data-testid | Accessible contract | Story states |
|---|---|---|---|
| Title | request-title | Textbox named Title | All |
| Submit | request-submit | Button named Submit request | All; disabled while Submitting |
| Error | request-error | Alert associated with title | Required, ServiceError |
| Confirmation/pending | request-status | Polite status | Submitting, Confirmed |

## 14. Tracking Event Matrix

N/A: no analytics in the example.

## 15. Heuristic Check

States expose progress and outcome. Correction and retry retain user intent. Required-field
focus and clear status text are covered; broader usability evaluation remains a separate scope.
