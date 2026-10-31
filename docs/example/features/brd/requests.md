# Business requirements — request submission

- Version: 2.0
- Status: illustrative
- Sources: Synthetic example brief in this document; no production approval is implied.

## Purpose and scope

A visitor submits a short request, receives clear confirmation only after it is saved, and
can correct invalid input or retry a temporary service failure. The example has no accounts,
approval process or external notification. Records survive only for the life of the local server.

## Business objectives

| ID | Objective | Success measure | Source |
|---|---|---|---|
| BO-01 | Submit a valid request with confidence that it was saved | Confirmation names the submitted title; saved request can be retrieved | Example brief |
| BO-02 | Recover from invalid input and service failure | No false confirmation; title retained for correction/retry | Example brief |

## Scope and constraints

- One required title, containing 1 to 80 characters after trimming surrounding spaces.
- Empty or whitespace-only input receives immediate feedback and creates no request.
- The form confirms only successful service acceptance; service failure offers a retry.
- Use synthetic data, an isolated browser context and a disposable local service.
- Authentication, shared-user concurrency, durable storage and production resilience are excluded.

## Risks and decisions

False success can mislead the visitor; lost input makes recovery harder. The service-error
scenario uses an explicit contract stub because the sample service has no outage control.
Live success and retrieval tests prove the local API boundary. The [review ledger](../../quality/srs-review/srs-review.md)
records this demonstration scope.

## Approval

Illustrative fixture only. An adopting project's business owner supplies actual scope and approval.
