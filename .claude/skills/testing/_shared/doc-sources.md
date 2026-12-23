# Scenario inputs and supporting context

The seven-stage automation workflow takes Gherkin as its first input. If it does not exist,
[author mode](../bdd-feature-writer/write-first-input.md) prepares feature files from supplied
behavior, user stories, acceptance notes or owner decisions. No BRD, SRS, UX document,
Storybook preview or upstream approval artifact is required for either path.

| Input | Use |
|---|---|
| Supplied behavior, user story, acceptance notes or owner decision | Authority for writing the first scenarios; preserve original outcomes, actors, values and scope |
| Supplied `.feature` files or pasted Gherkin | Expected behavior and requested inventory for normalization and automation |
| Intake charter | Selected TC IDs, original source revision/reference, assumptions, dependencies and unresolved decisions |
| Existing API contract | Request/response, operation, status and schema assertions when the scenario exercises that interface |
| Selector/accessibility documentation | Locator binding; existing accessible roles/labels may also be discovered in the application |
| Existing requirement/design documents | Optional corroboration or clarification when supplied or relevant |
| Application code, browser observations and previous runs | Locate controls, understand plumbing and diagnose actual results; never replace the expected result |

Preserve supplied scenarios when importing them. For new scenarios, retain the original request
or notes reference in the handoff/intake record so review can compare intent with the authored
Gherkin. Use source paths/revisions or a recorded original for pasted input; do not fabricate
citations or introduce a new document ceremony merely to hold a simple request.

Clear supplied behavior can be authored without another universal approval step. A missing
expected outcome, policy or limit becomes a precise owner question. An AI-generated scenario
cannot turn its own unsupported guess into a requirement. Conflicting scenario and contract
expectations remain a decision; do not silently choose whichever matches the implementation.

Missing broad product documentation is not itself a testing defect. Existing Storybook is
supporting preview context; it does not establish that a live backend works. Read
[oracle review](oracle-source.md) and [Gherkin format](gherkin-style.md). Testing conventions
may suggest questions and techniques; they cannot supply missing business rules.
