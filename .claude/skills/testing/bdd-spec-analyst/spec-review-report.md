# Shared scenario decisions and corrections

Use `docs/{project}/quality/spec-review/scenario-review.md` with the [scenario review template](../../../../.prompts/tasks/feature-workflow/assets/scenario-review-template.md). Preserve a project's existing equivalent ledger when adoption can map it unambiguously.

Use stable `QD-*` IDs for questions requiring an owner decision and `TS-*` for clear mechanical corrections. Each row names feature/TC IDs, source location and quote, test impact, responsible role, status and the answer or correction evidence. Check for duplicates and ID collisions before adding rows.

A business uncertainty goes to the scenario owner. API or selector contract issues go to that contract's owner; setup issues go to the environment owner. Do not route all failures to a business analyst. Suggested answers remain proposals until decided.

Blocking means a correct in-scope assertion or setup cannot be established. Clarifications that affect unrequested scenarios and wording issues remain visible without halting executable work. Resolve a row only when the source or implementation handoff reflects its answer. Preserve the ID and decision reference during rescans.

Do not create BRD/SRS review artifacts merely because the historical agent name contains “spec.” This ledger starts with Gherkin and does not certify product requirements completeness.
