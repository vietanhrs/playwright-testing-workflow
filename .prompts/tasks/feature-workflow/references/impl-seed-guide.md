# Implementation plan guide

Convert approved design into independently verifiable changes using
[the implementation template](../assets/impl-seed-template.md).

Each section names concrete paths, required prior outputs, implementation constraints, expected
behavior, and verification. Discover actual package scripts and source layout; never invent commands.
Separate schema migrations, compatibility changes, and rollout steps when they need independent rollback.

Trace verification to actual IDs in the generated map. Specify working directory, environment/data
prerequisites, exact test selection, expected case count, and pass condition. Zero selected tests,
unexpected skips, and stale reports cannot satisfy a gate. When coverage is missing, state the gap
and route it to Step 06 instead of inventing a TC ID.

Implement, review, run, and triage. Application fixes preserve approved assertions; specification
changes require a reviewed source update and regenerated downstream artifacts. Record release
approval separately from machine test results. No cross-provider CLI pipeline is required.
