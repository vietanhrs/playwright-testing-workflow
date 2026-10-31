# Shared decisions and corrections

Use `docs/{project}/quality/srs-review/srs-review.md`, the same report used by `bdd-ba`, on
the [review template](../../ba-doc-standard/templates/srs-review-template.md). Each item carries
a feature slug, its author, source evidence and the AC/condition it affects.

| Item | Use when | Required evidence |
|---|---|---|
| QD | A business or test-convention decision has multiple reasonable answers. | Location, quote, concrete test impact, options, owner, pending decision. |
| TS | One obvious correction fixes wording, links, traceability or an already-decided mismatch. | Location, defect, correction, consequence and owner. |

Allocate the next unused ID across the whole report; preserve IDs during rescans. Do not change
another feature's items accidentally. Where concurrent authors are possible, re-read the current
report before applying the patch and resolve ID collisions instead of overwriting an item.

Severity follows [analyze-spec](analyze-spec.md): A blocks test design, B needs clarification,
C is minor. Every finding quotes its evidence and names a test impact. For missing content,
state the searched sources and where the rule should be; for conflicts quote both sources.
Suggested answers remain proposals until the owner decides.

Business decisions go to the business owner; test conventions go to the QA lead. Keep questions
readable in business terms and place exact IDs/paths in their evidence. A resolved item retains
its ID, decision, resolving source and date. An answered QD whose approved behavior is not yet
reflected in the requirements stays actionable; do not mark the charter ready prematurely.

When migrating existing reports, preserve a complete old-ID to QD/TS mapping and update charter
and scenario links. Do not discard previously answered questions or silently renumber them.
