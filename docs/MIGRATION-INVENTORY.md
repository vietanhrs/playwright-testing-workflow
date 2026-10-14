# Migration inventory and portability decisions

The inventory retains all 5 BDD agent files, 22 testing method files, 46 feature-workflow
files, and 14 epic-template Markdown files selected for this workflow. The machine-readable
[manifest](MIGRATION-INVENTORY.json) records their portable paths. All remain present.

Project-specific sections were rewritten rather than published. The portable equivalents preserve
requirements analysis, approval gates, source citations, coverage techniques, selector contracts,
charters, traceability, review, execution, and evidence rules.

| Former dependency category | Portable replacement |
|---|---|
| Private tracker and authentication commands | Direct local specs or an authorized issue reference |
| Organization process repositories | Local screen/mocking guides and canonical templates |
| Product charter and architecture paths | PROJECT.md and ARCHITECTURE.md |
| Organization NFR baseline | Explicit project NFRs with no invented defaults |
| Product-specific tests and accounts | Synthetic local request-form example |
| Cross-provider implementation pipeline | Step 09's local implementation and verification plan |
| Legacy test grandfather lists | Mandatory source/trace validation on every scenario |
| Product-specific run flags | PROJECT, BASE_URL, and explicit layer flags |
| Known-defect exceptions | Strict gate; unexpected passing known defects require review |
| Historical vocabulary/unit-design documents | Local vocabulary guide and executable validators |
| Non-English source text | English instructions and examples |

Required references are bundled or replaced with equivalent local guidance. Diagram-rendering
tools and standards may be named for interoperability; no external private resource is needed.
Template placeholders describe future project artifacts and are not missing bundled dependencies.
Execution reports are generated and intentionally not committed. No source repository history,
credentials, real account data, or product implementation was imported.

Added: discoverable skill entrypoints, worked artifact chain, runnable Playwright harness,
negative gate/traceability tests, document/reference checks, and CI. HTML mockups work immediately;
Storybook is an adoption option using the host application's existing setup.
