# Non-functional requirements

Do not invent universal performance or availability targets. Define measurable, project-specific
requirements before creating acceptance tests.

| ID | Category | Requirement / threshold | Measurement | Owner | Status |
|---|---|---|---|---|---|
| NFR-001 | Accessibility | Specify keyboard, focus, labels, and contrast requirements | Agreed audit and browser checks | Product / QA | Draft |
| NFR-002 | Performance | Supply a workload and response-time target | Controlled measurements | Engineering | Draft |
| NFR-003 | Security | Define role boundaries, session rules, and data handling | Threat-informed tests | Engineering | Draft |
| NFR-004 | Reliability | Define recovery, retry, and degraded behavior | Failure-path tests | Engineering | Draft |

Browser tests alone do not establish load capacity, security, or accessibility compliance.
Record excluded NFR checks in the test charter with their separate verification method.
