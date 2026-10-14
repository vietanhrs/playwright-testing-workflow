# Review checklist

Produce findings only; do not edit the artifacts being reviewed.

## Rebuild coverage

Independently inventory requirements, actors, input partitions/boundaries, condition combinations,
state transitions, main/alternate/exception flows, and display rules. Compare to actual scenarios,
not just the author's coverage notes. Missing required behavior or claimed-but-absent coverage is High.

## Verify each oracle

Open the source path and section, verify the exact quote, and compare it to every Then assertion.
Fabricated sources/quotes or assertions that cannot fail are Critical. Overclaiming beyond the cited
rule, wrong expected values, or missing assertions are High. Source-existence validation is only a
mechanical aid; reviewers must assess meaning. Known-fail passing requires investigation.

## Inspect implementation

Check unique IDs, classification, outline row IDs, trace records, selector contracts, fixture
isolation, authenticated role boundaries, deterministic data, waits, and cleanup. Check for swallowed
assertions, `.only`, `.skip`, false positives from weak checks, and expected values learned from a run.
Do not label a stubbed test end-to-end against a real integration unless that integration is exercised.

## Run mechanical checks

From `tests/e2e/`, run `npm run check`. Inspect relevant steps and Page Objects manually because static
scanners are incomplete. Generated vocabulary and trace maps must match sources. Do not weaken the
checks or rewrite tests during review.

## Findings

Use `severity | file:line | evidence | test impact | proposed correction | owner role`.
Critical: can falsely pass a broken behavior. High: wrong oracle, missing coverage, broken isolation
or traceability. Medium: brittle implementation or unclear scenario. Low: readability/style.
End with PASS or CHANGES-REQUESTED and list reviewed scope and exclusions. Save to
`docs/{project}/spec-review/{feature-slug}/review.md`.
