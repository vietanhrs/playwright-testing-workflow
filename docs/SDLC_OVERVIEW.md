# Workflow gates

| Gate | Inputs | Deliverables | Approval |
|---|---|---|---|
| 0: Requirements | Existing evidence or approved requirements | BRD/SRS with IDs, assumptions, scope, and NFRs | Product / business owner |
| 1: Product design | Approved Gate 0 | UX, screens, component contracts, HTML or Storybook mockups | Product / design owner |
| 2: Test and technical design | Approved Gate 1 | Charter, scenarios, steps, trace map; API/TDD where relevant | QA / engineering |
| 3: Implementation and verification | Approved design and test scope | Implemented application, test review, browser evidence, gate decision | Responsible release owner |

Tests may be authored before application implementation. Label that state explicitly with
`@not-implemented`; an unexecuted requirement is not passed. The scaffold's strict machine
gate fails on skipped, flaky, unexpected, or missing selected tests. Human approvals are
recorded in the epic manifest; running a generator does not grant approval.

See the [workflow](../.prompts/tasks/feature-workflow/README.md) for the numbered steps.
