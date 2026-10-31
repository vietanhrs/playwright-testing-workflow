# Review the requirements package

Write `docs/{project}/quality/srs-review/srs-review.md` using the
[shared review template](../../ba-doc-standard/templates/srs-review-template.md).
Use [no fake finding](../_shared/no-fake-finding.md): each finding has source evidence and a concrete impact.

| Dimension | Check |
|---|---|
| Integrity | IDs, anchors, catalogs, diagrams, links and required sections resolve consistently. |
| Terminology | Actors, fields, states and business terms have one consistent meaning. |
| Consistency | Rules, journeys, state transitions and messages do not contradict one another. |
| Traceability | Every requirement has a business/design source; approved scope has requirements. |
| Decisions | Unanswered questions remain open; approved decisions are reflected in the documents. |
| Completeness and testability | Preconditions, outcomes, branches, boundaries and failures are observable. |
| Document boundaries | Business rules, screen contracts and API contracts each state their own obligations. |
| Cross-document agreement | BRD, UX, screens, Storybook and SRS describe the same behavior. |
| Interaction risks | Ownership, duplicate actions, repeated submission, concurrent edits, deletion and partial failure have rules when applicable. |

One root cause gets one item, listing all affected locations. Use **QD** for an owner decision
with at least two reasonable options; use **TS** for a correction with a clear answer. Keep the
business question readable and put exact paths/IDs in evidence. Preserve IDs and other authors'
items in the shared report. A scoped review states what it examined and what remains unreviewed;
do not claim full-package approval from a narrow pass.

Blocking decisions remove a reliable expectation or leave contradictory behavior. Clarifications
and minor corrections should not be inflated into blockers. Close an item only when the decision
or correction is visible in the source; keep resolution evidence and date. Recompute counts and
report the affected feature readiness. The business/design owner supplies the actual approval.
