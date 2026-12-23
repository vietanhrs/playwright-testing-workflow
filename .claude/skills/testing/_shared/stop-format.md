# Report a blocked step

Use one concise block per blocked scope:

```text
BLOCKED — <missing input or failed prerequisite and affected scenarios>
Owner: <role able to resolve it>
Next action: <concrete correction or decision>
Unaffected work: <what can continue, if anything>
Verification: <failed or not_run; command and evidence>
```

Distinguish a setup failure from an executed test failure. Do not create PASS, approval or coverage evidence for work that did not run. When a valid machine result exists, preserve it and explain its actual status; do not overwrite it with a hand-written substitute.

Offer alternatives only when they satisfy the same prerequisite, such as running the exact scope on an already prepared CI worker. Bypassing an oracle, excluding an inconvenient requested test, or weakening the gate is not a resolution. A missing optional design document is not a blocker if the supplied scenarios already define the expected behavior.

A blocked feature need not stop unrelated executable scenarios. Record each affected ID as not ready/not run and make any partial selection explicit.
