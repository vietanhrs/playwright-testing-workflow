# Adopt a Gherkin-first test workflow

1. Inspect the target repository instructions, existing testing setup and local changes. Merge
   only needed workflow/harness resources; preserve the target package manager and configuration.
2. Supply existing Gherkin or [write the first inputs](GHERKIN-AUTHORING.md) from known behavior.
   Run `npm run gherkin:check` for input-only validation. Record source revision and scope in [PROJECT.md](PROJECT.md).
   Keep expected outcomes intact; use scenario-owner decisions for ambiguities.
3. Adopt the five agent roles, six skill entrypoints, shared rules, relevant templates and
   their linked resources. Agents are optional; the same procedure can be followed manually.
4. Bind the existing application using [ARCHITECTURE.md](ARCHITECTURE.md). Set required environment
   names, readiness, authentication, data lifecycle and browser matrix. Do not copy the example
   application's behavior into the host application.
5. Normalize features under `tests/e2e/features/<project>/`. Preserve stable TC IDs, expand
   Examples deterministically and use supported classifications. Follow the [harness guide](../tests/e2e/README.md)
   for minimal metadata; BRD/SRS, screen and charter annotations are not mandatory feature inputs.
6. Adopt relevant existing API/selector contracts. The sample contract shows how to label live
   and mocked dependencies. Existing Storybook may inform testing; no preview server is required.
7. Replace sample `example` / `submit-request` arguments in map/coverage scripts and CI with
   your project and scope. Implement steps/Page Objects, generate the map, run static checks, and independently
   review the selected source/code revisions. Use the [seven-stage workflow](../.prompts/tasks/feature-workflow/README.md).
8. Start the host application and run `BASE_URL=http://127.0.0.1:3000 PROJECT=<project> npm run test:app`.
   Replace the URL with the configured test environment. Follow the runtime guide for exact TC scope.
9. Verify the machine result and evidence before reporting PASS. Record failures, omissions,
   unavailable checks and the dependency boundary. Optional history stays local and ignored.

## Upgrading the earlier requirements-first scaffold

The active workflow no longer authors or gates on BRD/SRS, UX, screens, Storybook or API design.
Their templates and sample artifacts are retired; existing documents in an adopting application
may remain authoritative supporting inputs. Preserve them in that application's documentation.

Move shared test decisions from `quality/srs-review/srs-review.md` to
`quality/spec-review/scenario-review.md` when migrating this scaffold's test-only ledger.
Do not move an application's actual BA review ledger. Scenario binding coverage replaces the
SRS-condition parser; old requirement metadata is supplemental, not a prerequisite.

Remove obsolete BA/preview commands from scaffold CI and use the new result verifier. Rebuild
maps and run evidence; do not relabel old report formats as current verified runs.
