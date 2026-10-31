# Frontend API contract — {project}

Status: Draft

| Field | Value |
|---|---|
| Feature scope | {feature-slug and UC/AC IDs} |
| Contract source / revision | {machine-readable path and revision, or N/A with reason} |
| Ownership | Hand-authored / Generated / Adopted |
| Validation / generation command | {actual command and working directory} |
| API owner / approval | {role; actual decision/date} |

## Operation and UI behavior map

| UC/AC | Screen / action | Operation | Request / constraints | Success / resulting state | Errors / recovery | Auth / preconditions | Observable side effects |
|---|---|---|---|---|---|---|---|
| {source ID} | {screen#anchor} | {contract operation} | {schema link} | {schema + state} | {codes/messages + state} | {role and seed} | {observable effect} |

## Test boundary and fixtures

| Target | API boundary | Fixture / handler or live setup | Reset / isolation | Untested scope |
|---|---|---|---|---|
| Storybook / Application | Mocked / Live / N/A | {repository path or setup procedure} | {procedure} | {explicit limitation} |

## Request and response examples

{Link deterministic examples for success and relevant errors to their contract operations.
Use synthetic data. Keep secrets and real account data outside the repository.}

## Validation and unresolved decisions

{Actual validation evidence; QD links for unresolved behavior; approval/revision required before
API-dependent step implementation. A contract-free feature records why no API boundary applies.}
