# Software requirements — request submission

- Version: 2.0
- Status: illustrative
- BRD: [Business requirements](../brd/requests.md)
- Review: [Decision and fix ledger](../../quality/srs-review/srs-review.md)
- Sources: [Example brief](../brd/requests.md), [UX](../design/ux/submit-request.md), [screen](../design/screens/RequestForm.md)

## 1. Purpose, scope and vocabulary

A visitor submits a title. A saved request is a record accepted by the service. The example
stores records only while its local service runs. Technical payloads are defined in the
[API contract](../../contracts/openapi.yaml); selectors remain in the screen specification.

## 2. Use-case catalog

| ID | Name | Functional group | Actor | Objective | Screen |
|---|---|---|---|---|---|
| UC-01 | Submit a request | Requests | Visitor | BO-01, BO-02 | [RequestForm](../design/screens/RequestForm.md) |

## 3. Use cases

<a id="uc-01"></a>
### UC-01 — Submit a request

| Attribute | Value |
|---|---|
| Actor | Visitor |
| Objective | BO-01, BO-02 |
| Linked business rules | BR-01, BR-02, BR-03 |
| Priority | Example core flow |
| Preconditions | The request form is open; service is available for successful submission |
| Postconditions | Accepted request is saved and confirmed; invalid or failed submission has no confirmation |
| Source | Example brief in the BRD |
| Interface | [Screen spec](../design/screens/RequestForm.md), [Storybook states](../design/storybook.md) |

**Main flow**

| ID | Actor action / trigger | Expected outcome |
|---|---|---|
| UC-01-MAIN-S1 | Visitor submits a valid title | The request sent to the service contains the title without surrounding spaces. |
| UC-01-MAIN-S2 | Service accepts the request | A successful submission shows Request submitted: followed by the trimmed title and makes the saved request retrievable. |

**Alternative flows**

| ID | Condition | Expected outcome |
|---|---|---|
| UC-01-A1 | Visitor corrects an invalid title and submits again | Successful correction clears the previous error and invalid-field state, then confirms the saved request. |

**Exception flows**

| ID | Condition | Expected outcome |
|---|---|---|
| UC-01-E1 | Empty or whitespace-only title is submitted | A blank title shows Title is required., focuses the invalid title field, leaves confirmation empty, and sends no request. |
| UC-01-E2 | Service temporarily rejects submission | Service failure shows Unable to submit. Try again., retains the entered title, leaves confirmation empty, and permits retry. |

**Field specifications**

| ID | Field | Business type | Required | Valid values / boundary | Default | Invalid outcome |
|---|---|---|---|---|---|---|
| UC-01-F-TITLE | Title | Text | Yes | The title field accepts at most 80 characters; a title of exactly 80 characters can be submitted. | Empty | Blank input uses UC-01-E1; the field prevents additional characters beyond the limit. |

## 4. Business rules

| ID | Rule | Linked use cases | Objective | Source |
|---|---|---|---|---|
| BR-01 | Trim surrounding spaces before sending and confirming a title | UC-01 | BO-01 | BRD constraints |
| BR-02 | Reject empty or whitespace-only titles without creating a request | UC-01 | BO-02 | BRD constraints |
| BR-03 | Accept titles of 1 to 80 characters after trimming | UC-01 | BO-01 | BRD constraints |

## 5. States and journeys

The [UX state flow](../design/ux/submit-request.md) defines Empty, Invalid, Submitting,
Confirmed and ServiceError. The correction journey combines UC-01-E1, UC-01-A1 and UC-01-MAIN-S2.
No additional cross-module business process is part of this example.

## 6. Non-functional requirements

| ID | Requirement | Measurement and target | Source |
|---|---|---|---|
| NFR-01 | Title has a visible associated label; errors use an alert and confirmation uses a polite status | Inspect screen semantics and browser assertions | Example accessibility scope |
| NFR-02 | Keyboard submission follows the same rules as pointer submission | Separate adopting-project browser check | Example accessibility scope |

NFR-01 and NFR-02 remain visible gaps in the generated condition coverage until dedicated
scenarios are authored and reviewed. Storybook checks and partial form assertions do not
automatically close them. Full accessibility, performance and security assessment remain outside this sample.

## 7. Verification matrix and approval

| Objective | Use cases | Rules | Screen / Storybook states |
|---|---|---|---|
| BO-01 | UC-01 | BR-01, BR-03 | Empty, Submitting, Confirmed |
| BO-02 | UC-01 | BR-02 | Required, ServiceError, Confirmed |

Joint SRS/screen/Storybook approval is illustrative. No actual stakeholder signature is asserted.

## 8. Revision history

| Version | Date | Changed IDs / reason |
|---|---|---|
| 2.0 | 2026-10-31 | Demonstrate contract-backed frontend integration and stable condition references |
