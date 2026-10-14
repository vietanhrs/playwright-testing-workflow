# Software requirements: request submission

Status: Illustrative example

## UC-01

A nonblank title produces a confirmation containing the trimmed title.

Actor: visitor. Precondition: request form is open. Main flow: enter title, submit, see
`Request submitted: {trimmed title}`. Successful correction clears prior error state and
removes the invalid-field attribute. Input accepts at most 80 characters.
Postcondition: confirmation is visible. Persistence is out of scope.

## UC-02

A blank or whitespace-only title shows Title is required., focuses the invalid title field, and leaves the confirmation empty.

Alternate flow: submit an invalid title, see the error, correct the title, submit again,
then receive UC-01's confirmation. The error is announced through an alert and the invalid
input has `aria-invalid=true`. No request is confirmed on invalid submission.

## NFR-01

The input has a visible associated label. Error and confirmation states are available to
assistive technologies. Keyboard submission uses the same validation as button activation.
