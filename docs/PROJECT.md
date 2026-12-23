# Project and scenario binding

Status: TEMPLATE. Fill during adoption; the bundled `example` is synthetic.

| Field | Supply |
|---|---|
| Project slug | Lowercase slug shared by documentation and test folders |
| First input | Existing or newly authored `.feature` files, source behavior/revision, selected TC IDs and scenario owner |
| Scope | Features, roles, browser matrix, selected Examples and exclusions |
| Expected behavior | Given/When/Then and Examples; optional explicit oracle references |
| Supporting contracts | Applicable API definition and selector mapping; version or content identity |
| Decisions | Owner for ambiguous outcomes and excluded cases |
| Environment | Application URL, readiness, authentication, data setup and cleanup |
| Service boundary | Live, mocked, mixed dependencies or no API, recorded per scope |
| Evidence | Report location, retention, access and redaction policy |

## Default paths

| Artifact | Destination |
|---|---|
| Gherkin input | `tests/e2e/features/<project>/**/*.test.feature` |
| Steps / Page Objects | `tests/e2e/src/steps/<project>/`, `src/pages/<project>/` |
| Charter / risk map | `docs/<project>/quality/spec-review/charter.md`, `risk-map.md` |
| Decisions and fixes | `docs/<project>/quality/spec-review/scenario-review.md` |
| Scenario-to-test map / review | `docs/<project>/quality/spec-review/<scope>/tc-map.md`, `review.md` |
| Binding coverage | `docs/<project>/quality/coverage/` |
| API / selectors | `docs/<project>/contracts/` or an existing authoritative location |
| Run evidence and local history | `tests/e2e/reports/` (ignored) |

Record deviations once here and update consumers together. Existing BRD/SRS, designs or
Storybook stories can be linked as supplemental evidence; creating them is not a gate.
