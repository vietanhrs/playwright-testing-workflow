# Adoption guide

## Bind to the host project

Copy `.claude/`, `.prompts/`, global guidance, and `tests/e2e/`, merging package scripts,
ignore rules and CI with the host project. Preserve its framework and package manager.
This starter uses one npm workspace lockfile; keep one consistent dependency strategy.

Fill [project context](PROJECT.md), [test environment binding](ARCHITECTURE.md), and [NFRs](NFR.md).
Use the same project slug in docs, features, Page Objects and steps. Keep the workflow's reusable
rules generic; record application details only in the adopting project's artifacts.

## Requirements and design

For new requirements, approve the BRD first, then write UX and screen specs. Author the SRS
and Storybook preview from those screens, review them, and obtain one joint design approval.
If approved BRD/SRS already exist, use them as the baseline, fill design/preview gaps, and
reconcile changes through the same owners. Do not require an unnecessary rewrite.

Use [canonical BA templates](../.claude/skills/ba-doc-standard/SKILL.md) and
[the workflow catalog](../.prompts/tasks/feature-workflow/CATALOG.md). Keep one project charter
with anchored feature sections and one review report with stable decision/fix IDs. Preserve
existing UC/BR/condition IDs when amending specs; use change-impact analysis before renaming.

## Storybook preview

Use the host's Storybook setup and its framework adapter. If none exists, the included
[HTML/Vite example](../examples/storybook/.storybook/main.ts) demonstrates a minimal setup;
adapt the renderer to the host. Storybook stories belong in the application/workspace, while
`features/design/storybook.md` maps story IDs to screen states and selector contracts.

Record loading, empty, success, validation, permission and service-error states where applicable.
Keep fixture values synthetic and declare all stubs. Preview validation checks the design state;
application integration tests use `BASE_URL` and the intended service boundary.

## API contracts

Adopt the actual authoritative contract or design the required operations with its owner.
Record contract revision, operation IDs, request/response shape, status/error variants, session
requirements, and the corresponding visible UI behavior in `contracts/api-contract.md`.
Keep generated definitions generator-owned. OpenAPI is the bundled example; GraphQL, RPC and
other documented contracts are valid when the same expectations can be resolved.
OpenAPI scenario annotations name the operation and, for stubs, the response status. Other
formats name the contract plus an explicit reviewed adapter record; see
[Gherkin metadata](../.claude/skills/testing/_shared/gherkin-style.md).

A mock is a deliberate scope choice. Cite its contract, install it before navigation when needed,
isolate its browser context, and tag the scenario `@mocked`. Mark real-service scenarios `@live-api`.
Never describe a stubbed dependency as a verified live integration. API-free flows document N/A.

## Implement and run tests

Create `tests/e2e/features/<project>/`, `src/pages/<project>/`, and `src/steps/<project>/`, then
register fixtures. Reuse the step vocabulary. Populate charter/AC/oracle/trace/condition/business
metadata and run validation, map generation, coverage review, and `bdd-reviewer` before execution.

Start the target application separately and run:

```bash
BASE_URL=http://127.0.0.1:3000 PROJECT=my-project npm run test:app
```

This is POSIX-shell syntax; set the same environment variables using your shell. The scaffold
starts only its local example. `.env.example` documents variables; the harness does not silently
load environment files. For exact acceptance scope, supply `REQUESTED_TC_IDS` as documented in
[the harness](../tests/e2e/README.md); missing or unexpectedly collected IDs fail the gate.

Update the example-specific check/map/coverage commands to your project. Remove example docs,
stories, app, fixtures and tests together if replacing them; adjust package scripts and CI.

## Data, decisions and evidence

Use synthetic accounts and a defined seed/reset/cleanup policy. Fresh contexts are the default;
saved sessions require explicit signed-out coverage. Keep credentials and evidence out of Git.
Local history is optional and remains ignored. Publish only evidence reviewed for its audience.

Manual exploratory charters and optional usability evaluation retain separate results; they do
not become automated passes. Open questions return to the BA/owner. Test findings return to the
appropriate writer; the runner reports application failures without changing the application.

Agents are optional helpers. Preserve skill folders and relative supporting references when
copying them; a lone `SKILL.md` is insufficient. No tracker or AI-provider account is required.
