# UX: submit request

Status: Illustrative example. Source: [SRS](../../epics/request-v1/51-radd/outputs/SRS.md).

Goal: submit a titled request with clear feedback. Entry: open the form. Platform: responsive web.

| State | Condition | User outcome | Action |
|---|---|---|---|
| Initial | Form opened | Empty title, no feedback | Enter title and submit |
| Invalid | Blank title submitted | Required-field guidance; focus returns to title | Correct and submit |
| Confirmed | Nonblank title submitted | Confirmation includes the trimmed title | Submit another title |
| Loading | N/A | Submission is synchronous in this example | N/A |
| Failure | N/A | No network or persistence exists in this example | N/A |

```mermaid
stateDiagram-v2
    [*] --> Initial
    Initial --> Invalid: Submit blank title
    Initial --> Confirmed: Submit nonblank title
    Invalid --> Invalid: Submit blank title
    Invalid --> Confirmed: Correct and submit
    Confirmed --> Invalid: Submit blank title
    Confirmed --> Confirmed: Submit nonblank title
```

Whitespace-only input belongs to the invalid state. Account management, storage, and cross-user
workflows are out of scope. Network states must be specified if persistence is added later.
