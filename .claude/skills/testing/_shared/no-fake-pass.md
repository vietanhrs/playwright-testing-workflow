# No fake pass

A test passes only because the observed result satisfies the supplied scenario and applicable contract. Every Then, including subsequent And/But assertions, must reach at least one falsifiable assertion.

Never make a test pass by copying the actual value into its expectation, removing or weakening an assertion, hiding an action failure, swallowing assertion errors, adding skip/focus markers, or silently dropping a requested TC. A truthiness check is insufficient when an exact outcome is known. Use independent soft assertions only when their failures still fail the test.

Best-effort handling is limited to non-oracle operations such as cleanup or an optional probe followed by a hard assertion. Record cleanup failures that can contaminate later tests. A caught failure cannot be the final word on a required action or expectation.

Keep writing, review and execution separate. Diagnose failures without changing expected behavior to match the build. A confirmed product defect keeps its original assertion; optional `@known-fail` metadata names the existing issue and unchanged expectation. An unexpectedly passing known-fail needs review: the product may be fixed, the data may differ, or the test may be weak.

The portable machine gate is strict: executed failures, flaky/retried passes, expected failures and active known-fail markers produce FAIL; empty/incomplete execution, skips, missing requested cases or invalid evidence produce ERROR. Neither is PASS. Run the result integrity check before reporting success. No known-defect waiver is configured. Accepted risk is a separate human decision, never a rewrite of execution facts.

Reruns diagnose transient problems and retain the original round, attempts and evidence. A passing retry does not establish that the original failure was harmless. Never label a mocked contract test as proof of live integration.
