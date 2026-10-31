# Software Requirements — {project}

- Version: {version}
- Status: draft | approved
- BRD: {relative link to features/brd/BRD.md}
- Review: {relative link to quality/srs-review/srs-review.md}
- Sources: {business inputs, UX, screens and decisions}

## 1. Purpose, scope and vocabulary

{Scope, business terms and actors. Use business names consistently. Business behavior belongs
here; request/response schemas belong in contracts/openapi.yaml and selectors in screen specs.}

## 2. Use-case catalog

| ID | Name | Functional group | Actor | Objective | Screen |
|---|---|---|---|---|---|
| UC-01 | {name} | {group} | {actor} | BO-01 | {relative screen-spec link} |

## 3. Use cases

<a id="uc-01"></a>
### UC-01 — {name}

| Attribute | Value |
|---|---|
| Actor | {allowed actor; denied actors where relevant} |
| Objective | BO-01 |
| Linked business rules | BR-01 |
| Priority | {agreed priority} |
| Preconditions | {observable starting state} |
| Postconditions | {observable outcome and persisted state} |
| Source | {input path and section or approved decision} |
| Interface | {screen spec and Storybook story/state references} |

**Main flow**

| ID | Actor action / trigger | Expected outcome |
|---|---|---|
| UC-01-MAIN-S1 | {action} | {observable outcome} |

**Alternative flows**

| ID | Condition | Expected outcome |
|---|---|---|
| UC-01-A1 | {valid alternative} | {observable outcome} |

**Exception flows**

| ID | Condition | Expected outcome |
|---|---|---|
| UC-01-E1 | {invalid input, denial or failure} | {state retained and user-visible response} |

**Field specifications**

| ID | Field | Business type | Required | Valid values / boundary | Default | Invalid outcome |
|---|---|---|---|---|---|---|
| UC-01-F-TITLE | {label} | text | yes | {inclusive limits} | {value or none} | {message/state} |

Use `N/A — reason` for an inapplicable table. An unresolved applicable rule references a QD
decision card; it is not an invented example. Preserve condition IDs on amendment.

## 4. Business rules

| ID | Rule | Linked use cases | Objective | Source |
|---|---|---|---|---|
| BR-01 | {all branches and measurable boundaries} | UC-01 | BO-01 | {source section} |

## 5. States and transitions

### SM-01 — {entity lifecycle}

| ID | From | To | Trigger / use case | Guard | Observable result |
|---|---|---|---|---|---|
| SM-01-T01 | {state} | {state} | {event, UC-01} | {condition} | {visible/persisted result} |

{Include permitted and refused transitions; use a diagram where it clarifies the lifecycle.}

## 6. User journeys

### PF-01 — {business journey}

| ID | Actor | Use case | Outcome passed to next step |
|---|---|---|---|
| PF-01-S1 | {actor} | UC-01 | {observable state/data handoff} |

{Include cross-screen and cross-actor sequences and final outcomes. Mark standalone use cases
that do not belong to a wider journey rather than inventing one.}

## 7. Non-functional requirements

| ID | Requirement | Measurement and target | Source |
|---|---|---|---|
| NFR-01 | {applicable accessibility, responsiveness or other requirement} | {observable acceptance criterion} | {source} |

## 8. Verification matrix

| Objective | Use cases | Rules | Journeys | Screen / Storybook states |
|---|---|---|---|---|
| BO-01 | UC-01 | BR-01 | PF-01 | {links} |

## 9. Decisions and approval

{Link unresolved QD cards. Record approval of SRS + screen specs + Storybook states as one package.}

| Role | Decision | Date | Evidence |
|---|---|---|---|
| {business/design owner} | pending | — | {approval record} |

## 10. Revision history

| Version | Date | Changed IDs / reason |
|---|---|---|
| {version} | {date} | {short summary} |
