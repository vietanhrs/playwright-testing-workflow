# Migration inventory and scope decisions

This update narrows the reusable workflow to **existing Gherkin → e2e automation → verified test
results**. The [machine-readable inventory](MIGRATION-INVENTORY.json) lists maintained files,
retired paths, and inspected source fingerprints. It excludes dependencies and runtime evidence.

## Available source and limits

The supplied updated main snapshot was inspected on 2026-12-23. It has no Git metadata, so no
upstream commit identity is asserted. Relevant available inputs are the shared testing rules,
feature-workflow e2e/QC steps, structured QC runtime modules, manifest/result checks, and
standalone test validators. The inventory records exact available shared/runtime source paths.

The source explicitly moves its testing agents, coverage/history/bug-ledger skills and harness
self-checks into an optional external QC repository. That directory is empty in the snapshot.
Both noninteractive SSH and HTTPS read-access checks timed out. Its latest contents therefore
could not be imported or verified. Existing portable agents were adapted from available rules;
new local equivalents are not represented as verbatim copies of inaccessible implementations.
The scaffold has no runtime dependency on that external repository.

## Adapted contracts

| Area | Maintained behavior |
|---|---|
| Entry | Supplied Gherkin, with optional first-input authoring from behavior notes; clear Then outcomes and stable TC/Examples IDs |
| Agents | Intake analyst, scenario author/normalizer, step writer, independent reviewer, runner |
| Skills and rules | Explicit operating scope, oracle evidence, honest blockers, no fake pass/finding |
| Supporting inputs | Existing API and selector contracts; optional existing design context |
| Traceability | Scenario-to-test map and structural binding coverage; no mandatory SRS parser |
| Implementation | TypeScript, fixtures and Page Objects; meaningful assertions and declared API boundaries |
| Execution | Structured argv, declared cwd/timeouts, fail-fast outcomes, exact selected scope |
| Result integrity | Fresh input/run identity, strict status/count reconciliation, canonical result and artifact verification |
| Evidence | Separate FAIL/ERROR/not-run handling, preserved rounds, redacted diagnostics and optional local history |
| Coordination | Test-only charter, risk map, decision/review/gate/bug templates and epic manifest |

## Retired or deliberately excluded

- Business research, BRD/SRS authoring, BA agents/standard, UX/screens and preview authoring.
- Mandatory Storybook runtime, sample stories, design approval gates and preview dependencies.
- API design as a workflow stage; existing API contracts remain available test inputs.
- Technical designs, application implementation/code review, deployment, release acceptance,
  vendor-routing orchestration, private telemetry, tracker posting and source-specific waivers.
- Mandatory SRS-condition coverage and the sample requirements/design documents.

Charter/risk/decision templates moved into the workflow's assets. The old test decision ledger
became `quality/spec-review/scenario-review.md`. Existing application-owned requirements are
not deleted by adoption. A legacy e2e entrypoint remains as a short router to the seven-stage flow.

The reusable files are English and contain no imported private hostnames, personal names,
company/product examples, accounts or runtime evidence. Tool/package names remain where needed.
The target's existing strict gate is retained: source-specific known-failure exceptions do not
turn an incomplete or failing run into PASS.

## Maintenance

Update the inventory when adding or retiring files and run `npm run docs:check`. Verify skill
entrypoints, local references, executable behavior and the [stage-by-stage mechanics](VERIFICATION.md).
Inventory presence is not a claim of semantic correctness; source-derived instructions and new
portable implementations both need their relevant reviews and tests.
