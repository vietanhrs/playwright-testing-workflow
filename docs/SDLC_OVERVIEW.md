# Requirements-to-test checkpoints

| Checkpoint | Input | Deliverables | Decision owner |
|---|---|---|---|
| Business scope | Research, processes, constraints, decisions | Reviewed BRD with stable objectives/rules | Business owner |
| Joint design approval | Approved BRD, UX and screens | SRS + screen specs + Storybook state previews | Business / design owners |
| Test readiness | Approved design and relevant API contracts | Feature charter, resolved blocking questions, risk/exploratory scope | QA / business owner |
| Test review | Gherkin, steps/POMs, requirement map and condition coverage | Findings, corrected artifacts, PASS / CHANGES-REQUESTED | Test reviewer |
| Execution gate | Reviewed tests and ready target environment | Actual results, evidence, strict selected-scope verdict | Runner; human acceptance remains separate |

API contract design or adoption runs alongside test design and completes before tests depend
on it. API-free features record N/A with a reason. Technical design, application implementation,
and application-code review are managed by the host project and have no mandatory artifacts here.

The strict gate requires every selected case to pass on its first attempt. Skips, missing cases,
flaky retries, known-fail markers and expected-failure tricks cannot produce PASS. Requirement
coverage is assessed separately; a successful subset does not establish full feature coverage.

Draft artifacts remain draft until an authorized owner approves them. The [worked example](example/README.md)
has illustrative readiness only. [Workflow steps](../.prompts/tasks/feature-workflow/README.md)
define the handoffs; [adoption](ADOPTION.md) covers host integration.
