# Source hierarchy and document map

| Source | Canonical location | Supplies |
|---|---|---|
| BRD | `docs/{project}/features/brd/BRD.md` | Business outcomes, actors and scope |
| SRS | `docs/{project}/features/srs/SRS.md` | Approved business behavior and test conditions |
| UX | `docs/{project}/features/design/ux/` | Journeys, state machines and user-visible failure/recovery |
| Screen specifications | `docs/{project}/features/design/screens/` | Components, visible behavior, copy and §13 selector contracts |
| Storybook | `docs/{project}/features/design/storybook.md` plus referenced story files | Reviewable rendering of approved screen states |
| API contracts | `docs/{project}/contracts/openapi.yaml` | Frontend operations, schemas, statuses, authentication and error envelopes |
| Test charter | `docs/{project}/quality/spec-review/charter.md#<feature-slug>` | Normalized, source-grounded ACs |
| Decisions | `docs/{project}/quality/srs-review/srs-review.md` | Owner answers and unresolved QD/TS items |

An adopted project's existing unambiguous filename can remain stable; resolve its actual path
through the project index. The bundled Storybook is under `examples/storybook/`.

Approved requirements govern business outcomes. Approved screen specs govern presentation;
approved API contracts govern request/response expectations. A contract can specify how a business
outcome is represented, but cannot silently change who may act or what the outcome means.
Record conflicts and route them to the owner instead of choosing whichever source makes tests pass.

Cite repository path, section/requirement ID and exact quote in each scenario's `# oracle:`.
Optional domain knowledge and approved testing conventions suggest coverage, data and questions,
not new expected business values. Existing tests and observed application behavior are evidence
of execution only. Storybook review proves preview coverage, not a live backend integration.

Read [project NFRs](../../../../docs/NFR.md) and the approved SRS for applicable measurable
requirements. Keep reusable documentation English; preserve quoted interface values from the
approved contract when testing a localized application.
