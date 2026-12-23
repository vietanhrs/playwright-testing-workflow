# Scenario inputs and supporting context

The supplied Gherkin is the first input and the primary behavioral contract for this workflow. Its Given/When/Then steps and Examples rows define preconditions, actions and expected outcomes. No BRD, SRS, UX document, Storybook preview or upstream approval artifact is required to start.

| Input | Use |
|---|---|
| Supplied `.feature` files or pasted Gherkin | Primary expected behavior and requested scenario inventory |
| Intake charter | Selected TC IDs, source revision, assumptions, dependencies and unresolved decisions |
| Existing API contract | Request/response, operation, status and schema assertions when the scenario exercises that interface |
| Selector/accessibility documentation | Locator binding; existing accessible roles/labels may also be discovered in the application |
| Existing requirement/design documents | Optional corroboration or clarification when supplied or relevant |
| Application code, browser observations and previous runs | Locate controls, understand plumbing and diagnose actual results; never replace the expected result |

Preserve supplied scenarios when importing them. Record source paths/revision or an immutable intake copy for pasted input, plus any normalization changes. A new expected outcome needs an explicit source or owner decision before it becomes executable. Conflicting scenario and contract expectations remain a decision; do not silently choose whichever matches the implementation.

An absent value becomes a precise question only when it affects an in-scope assertion or setup. Missing broad product documentation is not itself a testing defect. Storybook, when available, is supporting preview context; it does not establish that a live backend works.

Use [oracle review](oracle-source.md) to classify citations and [Gherkin style](gherkin-style.md) for optional source metadata. A generic testing convention may suggest a question or test technique; it cannot supply a missing business rule.
