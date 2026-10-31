# Review project testing conventions

Use this optional mode when adopting an existing suite or investigating inconsistent expectations.
Read current scenarios, their source citations, documented decisions and the project's
`quality/spec-review/project-conventions.md`. Do not edit the tests while scanning them.

Group observations by relevant axes such as display format, session setup, data ownership,
repeated-action handling and error presentation. For each axis list the asserted alternatives,
scenario counts, exceptions and whether the requirement actually states the behavior.
Frequent behavior is evidence of consistency, not evidence that it is correct.

Write `quality/spec-review/conventions-scan-report.md` and shared QD cards for uncertain or
conflicting conventions. The business owner decides business rules; the QA lead decides test
conventions. Only actual decisions can enter
[the approved conventions template](../../ba-doc-standard/templates/project-conventions-template.md).
An approved business decision must be reflected in the SRS before becoming an executable oracle.
Existing source-grounded scenarios take precedence over a statistically common convention.

Report changed inputs and repeat the scan when they materially change. A scan does not authorize
changing application behavior, posting issues or replacing expected values with observed results.
