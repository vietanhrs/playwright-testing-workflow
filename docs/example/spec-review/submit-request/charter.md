# Feature charter: submit request

Status: ready-for-test for the illustrative example only.
Sources: [SRS](../../epics/request-v1/51-radd/outputs/SRS.md), [screen](../../screens/RequestForm.md).

## Mission and actors

A visitor submits a title and receives validation or confirmation. Synthetic local data only.

## Acceptance criteria

| ID | Given / When / Then | Source |
|---|---|---|
| AC-REQUEST-01 | Given an open form, when a nonblank title is submitted, then the confirmation contains its trimmed value and the prior error is cleared | UC-01 |
| AC-REQUEST-02 | Given an open form, when a blank/whitespace title is submitted, then the error appears, focus returns to the invalid input, and no confirmation appears | UC-02 |

## Coverage inventory

Required automated scope: valid title with surrounding spaces, empty title, whitespace-only title,
and error correction journey. Full length-boundary and accessibility audits are outside this small
starter's selected scope; add them before adopting this as a real application's acceptance suite.

## Data and environment

Local example server; no identity, API, or database. Every test has a fresh browser context.

## Verdict

Ready for the stated example scope. No unresolved blocking ambiguity in these criteria.
See [spec issues](spec-issues.md). This does not assert full SRS/NFR automation coverage.
