# Record scenario intake and scope

Use the [charter template](../../../../.prompts/tasks/feature-workflow/assets/charter-template.md) in `docs/{project}/quality/spec-review/charter.md#<feature-slug>`. Preserve unrelated sections. This charter records the supplied scenarios; it is not a new requirements-authoring gate.

Record:

- Input paths and revision/content identity, including an original record for pasted Gherkin.
- Requested concrete TC IDs and Examples rows, source filename and optional scope slug.
- Supplied preconditions, actions and expected outcomes; actors and deterministic data.
- Test target, browser/layer, mocked/live boundary and applicable API/selector references.
- Readiness dependencies, unresolved decisions and explicit exclusions with reasons.
- Risk notes and the next responsible role.

Keep existing TC IDs. When IDs are absent, mark them for normalization rather than inventing a separate business requirement hierarchy. Optional AC or upstream IDs can be retained without becoming compulsory.

Use `ready-for-implementation` when every selected scenario has a settled expected outcome and the implementation prerequisites are available. Otherwise name the affected blocked IDs and allow a clearly recorded independent subset to continue. Do not claim owner approval beyond actual evidence or require a new signoff when the user already supplied the accepted scenario contract.

Hand off the anchored scope and source identity to the feature writer. A later change to expected behavior invalidates the affected review and must remain visible.
