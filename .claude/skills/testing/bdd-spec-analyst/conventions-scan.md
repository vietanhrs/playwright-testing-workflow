# Optional conventions scan

Use during adoption or when existing scenarios assert inconsistent outcomes. Inspect the affected scenarios, actual cited contracts and decisions; do not repair tests while reviewing them.

Group alternatives by relevant axes such as formatting, session setup, data ownership or error presentation. Record scenario IDs, source support and exceptions. Frequency shows consistency, not correctness. Missing or contradictory intent becomes a decision in [the shared scenario report](spec-review-report.md).

Use the [project-conventions template](../../../../.prompts/tasks/feature-workflow/assets/project-conventions-template.md) for decided testing conventions. A convention may standardize fixture/locator practices but cannot silently override a supplied scenario's business outcome.

This scan does not authorize application changes, new business rules or external publication.
