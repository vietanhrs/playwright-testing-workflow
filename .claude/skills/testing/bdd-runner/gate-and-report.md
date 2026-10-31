# Gate and report

The machine gate passes only when the runner completes successfully, selected cases are nonempty,
and every selected case passed on its first attempt without skips, expected failures, or active
known-fail markers. It reports selected IDs, attempts, errors, and evidence paths. This is an
execution gate; requirement completeness still needs the reviewer and traceability map.

The current machine result uses `workflow-run/v1`: `runId`, timestamps, project, requested IDs,
`notRun`, verdict, reasons and case results including tested boundary. An explicit requested set
must match the recorded scope; missing or filtered IDs prevent PASS. Scope checks supplement the
nonempty-selection and first-attempt rules. Do not assert a verdict independent of these facts.

Classify findings separately from severity:

| Class | Evidence | Route |
|---|---|---|
| Product defect | Correct source expectation differs from actual application | Application owner |
| Test-case defect | Oracle or coverage contradicts source | Feature writer |
| Script defect | Locator, fixture, or step fails to implement the scenario | Step writer |
| Environment issue | Evidence of setup, network, data, or infrastructure failure | Environment owner |
| Known defect | Existing issue and unchanged approved oracle | Existing issue owner |
| Exploratory observation | Outside planned oracle, awaiting confirmation | Product / QA |

A green known-fail needs investigation; it is not proof of softened assertions. Flakiness needs
supporting evidence, not merely a successful retry. Skips and missing prerequisites remain not-run.

Write `tests/e2e/reports/gate/bug-report.md` with one entry per finding:

- ID, TC IDs, scenario, component, severity, and class
- Exact command and prerequisites to reproduce
- Expected result with requirement citation and quote
- Actual result and decisive error line
- Screenshot, trace/video links, and any unavailable evidence with reason
- Affected requirement and owner role

Use relative evidence links. Copy evidence into a self-contained report folder before authorized
external sharing. Never post issues or messages merely because the role is called runner.
Use [the report templates](../../../../.prompts/tasks/feature-workflow/CATALOG.md).

Keep reports and [run history](../test-report/index.md) under gitignored execution directories.
Describe absent evidence with its reason. Human review of requirements and coverage remains
separate from the execution gate; an accepted risk does not turn a failed selected test green.
