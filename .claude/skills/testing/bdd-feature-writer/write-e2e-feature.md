# Write journey scenarios

Use the ready charter to identify a user goal spanning states, screens, roles, or integrations.
Inventory main, alternative, and exception flows, including each handoff and persistence boundary.
Cite every requirement involved and give each scenario a unique TC ID with `@e2e` and `@fn`
or `@ui` classification. Put files under `tests/e2e/features/{project}/e2e/`.

Keep steps business-readable and reuse vocabulary. Actor switching needs explicit session and data
isolation; do not reuse a privileged session by accident. State external prerequisites and cleanup.
Use trace records for every covered requirement and all relevant screen paths.
Use `# srs_ref:` for the specific journey steps and transitions, not every condition of every
screen visited. Include request/response expectations from approved API contracts when needed,
and distinguish a mocked frontend journey from a live application/service integration.

The starter's correction flow demonstrates the journey mechanism on one screen. Real multi-screen
journeys require project-specific fixtures and Page Objects. Execute with the correct project and
`INCLUDE_E2E=1`; serial execution is the default until data isolation is proven.
