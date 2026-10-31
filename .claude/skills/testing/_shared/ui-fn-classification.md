# @ui vs @fn classification (method layer — portable)

Every scenario carries exactly one classification tag.

## @ui — presentation / rendering
The oracle is about what the user *sees*: layout, labels, visibility, states
(enabled/disabled), copy, ordering, empty states, responsiveness.
- "the login button is visible", "the list shows the Products title",
  "an error banner appears".

## @fn — functional behaviour
The oracle is about what the system *does*: navigation/routing, data changes,
permissions/RBAC outcomes, computed results, side effects.
- "logging in as an approver lands on the approver dashboard", "submitting creates a record",
  "a suspended account is blocked".

## Deciding
- Ask: *if the pixels were perfect but the behaviour wrong, would this scenario
  still pass?* If yes, its primary oracle is presentation → `@ui`. If the wrong
  behavior would fail an assertion about data, permissions or side effects → `@fn`.
- A scenario that meaningfully asserts both can be split; if kept together, tag
  by its primary oracle.

## Worked examples
- A product list renders its title, items and empty state → `@ui`.
- Role-based landing / RBAC outcome after login → `@fn`.
