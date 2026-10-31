# Migration inventory and portability decisions

This revision aligns the reusable document and testing contracts with the updated workflow,
scoped to business requirements through frontend integration evidence. The
[machine-readable inventory](MIGRATION-INVENTORY.json) lists maintained files and explicitly
records replaced or retired paths. It includes the supporting scripts, schemas and examples
needed by the documentation; it excludes dependencies, preview builds and execution evidence.

## Updated contracts

| Area | Portable workflow |
|---|---|
| BA author/reviewer | `bdd-ba` authors BRD, screens and SRS from business/design sources and reviews before owner approval |
| Document standard | Canonical English templates in `ba-doc-standard`; structural validation supports their explicit IDs |
| Sequence | BRD approval → UX/screens → SRS + Storybook → joint design approval → BDD chain |
| Design preview | Required Storybook story/state mapping; optional shell decorator and walkthrough |
| API design | Adopt or author the frontend's approved contract; map requests/responses/errors to visible states |
| Testability review | Shared anchored project charter, QD decisions, TS fixes, risk map and exploratory charters |
| Test metadata | Requirement/screen trace, condition-level SRS references, business summaries and boundary labels |
| Coverage | UI-focused English condition parser, generated Markdown and coverage-review.html; gaps stay visible |
| Run results | Versioned `workflow-run/v1`, strict requested-scope accounting, live/mocked boundaries and evidence |
| History | Optional ignored local snapshots/dashboard with copied evidence; no product history imported |

## Deliberate scope decisions

- Technical design documents, application implementation plans, application-code review and delivery orchestration are removed from the template workflow.
- API contracts remain because frontend integration depends on them. An independent API testing pipeline is outside this scaffold.
- Storybook replaces standalone HTML mockup artifacts. The sample renderer uses HTML/Vite; adopting projects retain their own framework adapter.
- Private tracker integrations become local documents or authorized references; the workflow requires no tracker account.
- Business/domain knowledge supports risk discovery and questions, while expected results remain grounded in approved specifications.
- English templates and parsers are adapted together. No organization-specific language policy, hosts, credentials, data or names are imported.
- Source-specific known-failure waivers are not adopted. Every selected test must pass on its first attempt; omissions and skips cannot pass.
- Source dashboards that require separate API taxonomy, tracker actions or private scripts are replaced with self-contained UI coverage and run-history tools.
- Runtime evidence stays ignored, including archived screenshots/traces. Coverage pages contain specification/test references, not execution data.

The old BRD/SRS templates now point conceptually to the canonical BA standard; old analyst
issue/digest documents are replaced by the shared review ledger. Removed paths and replacements
are recorded in the manifest rather than retained as contradictory instructions.

The worked example includes an actual local API boundary and a separately labeled service-error
stub. Storybook preview checks have their own command and do not claim application integration.
Its two uncovered NFR conditions intentionally demonstrate honest gap reporting.

## Maintaining the inventory

When adding/removing workflow files, update `files` and, for a superseded legacy contract, its
`retired` entry. Run `npm run docs:check` and check the relevant commands and references. Preserve
the source of each expected result through edits; documentation synchronization alone cannot
establish business approval or test execution.
