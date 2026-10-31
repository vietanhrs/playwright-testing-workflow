# Project context and documentation binding

Status: TEMPLATE — fill during adoption. The bundled `example` is synthetic and has no production approval.

| Field | Supply |
|---|---|
| Project slug | One lowercase slug shared by docs and test folders |
| Mission and scope | User problem, business outcomes, included capabilities and exclusions |
| Actors | User roles, permissions and external system actors |
| Sources | Business documents, approved decisions, existing BRD/SRS and authorized issue references |
| Approval owners | Roles approving BRD, joint SRS/screen/Storybook package, API contracts and test scope |
| Business domain | Optional domain knowledge for risk discovery; expected behavior still needs an approved source |
| Storybook | Workspace/config path, start/build commands, preview URL and version/revision |
| API boundary | Live service, contract-backed stubs, mixed dependency set, or N/A with reason |
| Test scope | Features, TC IDs, browsers, roles and supported platforms |
| Evidence | Access/retention policy; generated evidence is ignored by default |

## Canonical paths

| Artifact | Default destination |
|---|---|
| BRD / SRS | `docs/<project>/features/brd/BRD.md`, `features/srs/SRS.md`; module files when needed |
| UX / screens | `docs/<project>/features/design/ux/`, `features/design/screens/` |
| Storybook mapping | `docs/<project>/features/design/storybook.md`; stories stay in the project's Storybook workspace |
| API contracts | `docs/<project>/contracts/openapi.yaml` or the approved contract format |
| API-to-UI mapping | `docs/<project>/contracts/api-contract.md` |
| Feature charter | `docs/<project>/quality/spec-review/charter.md#<feature-slug>` |
| Decisions and fixes | `docs/<project>/quality/srs-review/srs-review.md` |
| Risks / conventions | `docs/<project>/quality/spec-review/risk-map.md`, `project-conventions.md` |
| Requirement-to-test map | `docs/<project>/quality/spec-review/<feature-slug>/tc-map.md` |
| Coverage review | `docs/<project>/quality/coverage/` |
| Test artifacts | `tests/e2e/features/<project>/`, `src/steps/<project>/`, `src/pages/<project>/` |
| Execution evidence/history | `tests/e2e/reports/` (ignored) |

The example binds its module to `features/brd/requests.md` and `features/srs/requests.md`.
Existing epic-based requirements can
remain in place if trace references resolve uniquely. Record deviations once here; update
consumers and validators together. Avoid maintaining duplicate authoritative specifications.
