# Amend requirements without breaking traceability

Before changing an existing ID, find its references in the SRS, BRD verification matrix, UX,
screen specifications, Storybook state map, test charter, risk map and Gherkin `# trace:` /
`# srs_ref:` comments. Inspect shared rules and the other use cases that rely on them.

1. State the approved change and its source. An application discrepancy alone is not a change request.
2. Update in-scope document sections and both directions of their links while preserving IDs.
3. Identify affected screen states, API-contract dependencies, ACs and scenarios in the handoff.
4. Leave undecided behavior open in QD cards. Route clear corrections outside this role's write
   scope to their owners as TS rows, with file/section and consequence.
5. Re-run document validation and link/trace checks. Report any old defect separately from new
   defects, but fully validate each requirement changed in this pass.

Search tools reveal references, not semantic equivalence. Read prose that restates a rule without
its ID; record duplicate rule wording as a consistency issue. Preserve explicit condition IDs when
adding rows so tests cannot silently attach to a different transition or step.
