# BDD review — {feature-slug}

Status: Draft · Reviewer role: {role} · Reviewed revision/date: {revision / YYYY-MM-DD}
Verdict: {pass / changes-requested / blocked}

## Scope and evidence

| Input | Path / revision | Approval or validation evidence |
|---|---|---|
| SRS, UX and screen contracts | {paths and IDs} | {joint approval reference} |
| Storybook preview | {map and story IDs} | {build and review evidence} |
| Charter and risk map | {product paths and feature anchors} | {scope/risks} |
| API contract and test policy | {contract path / N/A reason} | {approved mocked/live boundary} |
| Features, steps and Page Objects | {files / revision} | {generated spec/typecheck evidence} |
| Traceability and coverage | {tc-map and coverage report} | {command / revision / gaps} |

Target: {application / Storybook}; API mode: {mocked / live / none}. A Storybook or mocked-API
review must not claim whole-application or backend integration coverage.

## Coverage and assertion assessment

| Approved requirement / risk | TC IDs | Observable assertions | Missing behavior / branch | Disposition |
|---|---|---|---|---|
| {UC/BR/NFR or risk} | {TC IDs} | {step/Page Object assertion references} | {gap or none} | {owner/action} |

Check expected results against approved sources, selectors against screen §13, fixture data
against API contracts, isolation/cleanup, accessibility and negative/recovery paths. Source
reference presence alone is not proof of an implemented assertion or successful execution.

## Findings

| ID | Severity | Source and test evidence | Impact / required change | Owner role | Status |
|---|---|---|---|---|---|
| {finding} | {blocking / major / minor} | {path:line or source anchor} | {concrete defect} | {role} | {open/resolved} |

Business/design ambiguity joins the shared SRS review report; test implementation defects route
to the step writer. Record any accepted exclusion with owner and rationale.

## Verdict and handoff

[Explain the verdict, remaining blockers and exact selected tests ready for execution. A review
pass does not mean tests ran. Record the command/filter and target/API mode intended for the runner.]
