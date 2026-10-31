# UX — submit and correct a request

Status: illustrative. Sources: [BRD](../../brd/requests.md) and [SRS](../../srs/requests.md).
Actor: visitor. Goal: save a request and see an honest outcome.

```mermaid
stateDiagram-v2
    [*] --> Empty
    Empty --> Invalid: submit blank title
    Empty --> Submitting: submit valid title
    Invalid --> Invalid: submit blank title
    Invalid --> Submitting: correct and submit
    Submitting --> Confirmed: service accepts
    Submitting --> ServiceError: service rejects or is unavailable
    ServiceError --> Submitting: retry valid title
    Confirmed --> Invalid: submit blank title
    Confirmed --> Submitting: submit another valid title
```

| State | Visitor sees | Available action |
|---|---|---|
| Empty | Labeled blank title and submit action | Enter and submit title |
| Invalid | Required message and focus on title; no confirmation | Correct title |
| Submitting | Pending status; submit action unavailable | Wait for the service |
| Confirmed | Confirmation naming the trimmed title | Submit another request |
| ServiceError | Retry message; retained input; no confirmation | Retry |

The [screen spec](../screens/RequestForm.md) defines components and selectors.
The [Storybook mapping](../storybook.md) demonstrates each state. The browser journey exercises
invalid → correction → confirmed against the live local service. A separate declared stub
exercises the error → retry → confirmed path.
