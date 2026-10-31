# Risk map and exploratory charters

Write the feature's anchored section in `docs/{project}/quality/spec-review/risk-map.md` using
the [risk template](../../ba-doc-standard/templates/risk-map-template.md). Link it from charter §7.
An exploratory charter describes a bounded investigation; it is distinct from the normalized
test charter that supplies acceptance criteria.

1. Inventory relevant actors/actions, fields, transitions, calculations, time boundaries,
   external interactions and observable outputs from the requirements.
2. Identify consequential risks: ownership, denied access, duplicate action, concurrent edits,
   state loss, stale data, partial failure, date/locale boundaries and recovery where applicable.
   Optional domain knowledge suggests risks and input partitions; it supplies no expected result.
3. Give each risk `R-<MODULE>-<NN>`, consequence, source condition, severity and coverage link.
   Use BLOCKER for severe authority/data loss violations, CRITICAL for major business outcomes,
   MAJOR for materially broken work and MINOR for limited impact; justify from actual scope.
4. Create `EC-<MODULE>-<NN>` exploratory charters with a mission, risk, roles/data, bounded ideas
   and one state: `to-scenario` (approved oracle and automatable), `manual-exploratory`, or
   `waiting QD-*` (undecided outcome). Report manual evidence separately from automated coverage.
5. Missing high-impact rules become shared QD cards. A feature cannot be ready while a blocking
   expected result is unresolved. A manual-exploratory plan does not resolve a missing oracle.

The feature writer turns `to-scenario` entries into scenarios and records their TC IDs in
Covered by; the reviewer checks that every BLOCKER/CRITICAL risk has a real test or explicit
manual exploratory commitment. Session results and unplanned observations never become
requirements without an owner decision. Mark inapplicable risk categories with reasons.
