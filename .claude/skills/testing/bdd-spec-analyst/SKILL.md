---
name: bdd-spec-analyst
description: Normalize requirements into a test charter and report specification gaps.
---

# bdd-spec-analyst

Read direct requirements, an authorized issue and linked specs, or pasted inputs. Cross-check the existing SRS, approved design and Storybook states. Normalize this feature into `docs/{project}/quality/spec-review/charter.md#<feature-slug>`, maintain its risk-map section, and append QD decisions/TS corrections to `quality/srs-review/srs-review.md`. Each AC has an exact source and observable result. Readiness requires no unresolved blocker affecting the feature. Preserve other features and authors; do not change requirements, tests or application code.

## Method files

- [read-sources](read-sources.md)
- [write-charter](write-charter.md)
- [analyze-spec](analyze-spec.md)
- [shared decisions and corrections](spec-review-report.md)
- [risk map and exploratory charters](risk-map.md)
- [conventions scan](conventions-scan.md) — only for adoption or inconsistent test expectations

## Shared contracts

Read [project conventions](../_shared/project-conventions.md), [source rules](../_shared/doc-sources.md), [test design](../_shared/test-design-techniques.md), [Gherkin style](../_shared/gherkin-style.md), [no fake pass](../_shared/no-fake-pass.md), and [no fake finding](../_shared/no-fake-finding.md) as applicable. Commands run from `tests/e2e/` unless stated otherwise.
