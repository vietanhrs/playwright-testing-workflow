# Paths and ownership

Use one project slug and [project binding](../../../../docs/PROJECT.md). First inputs live in
`tests/e2e/features/{project}/`; implementations live in `src/steps/{project}/` and
`src/pages/{project}/` under the same harness. Generated specs and runtime reports stay ignored.

Keep charter/risk/decisions in `docs/{project}/quality/spec-review/`, maps/reviews in its
`{scope}/` subfolder, binding coverage in `quality/coverage/`, and applicable existing API/selector
contracts at their canonical locations. The [epic manifest](../../epic-template/index.md) is
optional coordination and never requires business-authoring folders.

Paths must remain repository-relative where tools require them; reject traversal, unsupported
placeholders and accidental cross-project scope. Link an existing authoritative document
rather than creating a second copy. Runtime run directories identify individual attempts.
