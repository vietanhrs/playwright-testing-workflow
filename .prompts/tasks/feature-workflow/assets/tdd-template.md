# Technical Design Document — {module}

Write in English. Mark irrelevant sections N/A with rationale.

## Amendment Log

<!-- Only present once this TDD has been amended at least once. Add one row per amendment,
newest last. Each amendment's actual content goes into a dated subsection in the body
(`### {N}b. … (added YYYY-MM-DD)`), not into this table — the table is an index. -->

| Date | Epic | Author | Summary |
|------|------|--------|---------|

---

## 1. Overview

### 1.1 Context
### 1.2 Problem statement
### 1.3 Goals & non-goals
### 1.4 Glossary

## 2. Requirements

### 2.1 Functional requirements
### 2.2 Non-functional requirements

<!-- Cite approved project NFRs; never invent or silently apply a number that does not fit
this module's actual scale (CLAUDE.md hard rule). -->

## 3. Design (high-level & detailed)

### 3.1 Architecture
### 3.2 Main flows
### 3.3 Algorithms, business rules & state machines

<!-- Pull state machines from the Step 05 screen specs where this module has UI-driven
state; business rules from BP/SRS. Don't re-derive from scratch if Gate 0/1 already stated
them precisely — cite. -->

### 3.4 Coding standards & configuration

<!-- Per-stack: point at docs/DEVELOPMENT_STANDARDS.md's section for this product rather
than restating it. -->

## 4. Integration & API flow

### 4.1 Integration context
### 4.2 Services involved
### 4.3 End-to-end business flows

<!-- Architecture-of-integration: which services call which, in what order, on what
transport. Distinct from §5 — this section narrates the flow, §5 is the endpoint shape. -->

## 5. API design

<!-- Narrative summary only. The actual contract is Step 07's output
(docs/{project}/apis/openapi.yaml and/or the generated BFF spec) — reference it, don't
duplicate it here. If Step 07 found no new endpoint needed for this module, say so. -->

## 6. Database design

### 6.1 ERD
### 6.2 Main tables
### 6.3 Enums
### 6.4 Migrations

## 7. Options considered

<!-- Design-alternatives log: for this module's key decisions, what else was considered and
why it was rejected. One entry per non-obvious decision — don't manufacture alternatives
for choices that had no real second option. -->

| Decision | Alternatives considered | Why rejected | Chosen |
|----------|--------------------------|---------------|--------|

## 8. Cross-cutting concerns

<!-- Security, observability, auth, rate-limiting, error handling, i18n — whatever applies.
Cite docs/NFR.md where relevant. -->

## 9. Deployment & backward compatibility

## 10. Testing strategy

<!-- Narrative — how this module is tested overall (unit/integration/e2e mix, environments).
Distinct from Step 06's E2E test cases, which this section should reference, not restate. -->

## 11. Risks & open questions

## 12. Roadmap

## 13. References
