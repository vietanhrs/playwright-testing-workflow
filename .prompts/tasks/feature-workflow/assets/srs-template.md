# Software Requirements Specification — {module}

| Field | Value |
|-------|-------|
| **Product** | {project} |
| **Module** | {module} |
| **Status** | DRAFT |
| **Owner** | |
| **Reviewers** | |
| **Version** | 1.0 |
| **Last Updated** | YYYY-MM-DD |
| **BRD Reference** | `docs/{project}/features/brd/{module}.md` |

## Amendment Log

| Epic | Date | Author | Change Summary |
|------|------|--------|----------------|
| {epic} | YYYY-MM-DD | | Initial draft |

---

## 1. Introduction

### 1.1 Purpose

> Scope of this SRS: which epics and feature slices it covers. Note if migration mode (`[TARGET]` markers indicate designed-but-not-implemented requirements).

### 1.2 Definitions & Acronyms

| Term | Definition |
|------|------------|

---

## 2. System Overview

### 2.1 Actors

| Actor | Type | Description |
|-------|------|-------------|
| | Internal / External / System | |

### 2.2 Structural Model

> Business-layer entities and relationships only — no physical schema, no foreign keys, no indexes.
> Use PlantUML class diagram syntax.

```plantuml
@startuml structural-model
!theme plain

class EntityA {
  +id
  +attribute1
  +attribute2
}

class EntityB {
  +id
  +attribute1
}

EntityA "1" --> "many" EntityB : relationship
@enduml
```

### 2.3 Use-Case Diagram

> Overview diagram — all actors and their top-level use cases.

```plantuml
@startuml uc-overview
left to right direction
actor ActorA
actor ActorB
rectangle System {
  usecase "UC-01 ..." as UC01
  usecase "UC-02 ..." as UC02
}
ActorA --> UC01
ActorB --> UC02
@enduml
```

---

## 3. Use Cases

<!-- Repeat this block per UC -->

### UC-01 — [Name]

| Field | Value |
|-------|-------|
| **Actor** | |
| **REQ-TYPE** | FR / SR / TR |
| **Priority** | Must / Should / Could |
| **Linked BO** | BO-01 |
| **Linked BR** | BR-01, BR-02 (if applicable) |

**Preconditions:**
-

**Postconditions:**
-

**Main Flow:**

| Step | Actor | Action |
|------|-------|--------|
| 1 | | |

**Alternate Flows:**

| Alt | Trigger | Steps |
|-----|---------|-------|
| A1 | | |

**Exception Flows:**

| Exc | Trigger | System Response |
|-----|---------|-----------------|
| E1 | | |

**Field Specifications:**

| Field | Type | Required | Validation | Notes |
|-------|------|----------|------------|-------|

---

## 4. Process Flows

> Include only for UCs with multi-actor coordination or complex sequencing.
> Use PlantUML activity swimlane. See `.prompts/tasks/feature-workflow/references/bpmn-uml-guide.md`.

### PF-01 — [Process Name] (covers UC-xx, UC-yy)

```plantuml
@startuml pf-01
|ActorA|
|ActorB|
|System|
start
|ActorA|
:Action;
|System|
:Response;
stop
@enduml
```

| Step | Actor | Action | Notes |
|------|-------|--------|-------|

---

## 5. State Machines

> Mandatory for any entity with ≥3 states or a lifecycle spanning multiple actors.
> Use PlantUML state diagram.

### SM-01 — [EntityName] Lifecycle

**States:** [list]
**Triggers:** [list events/conditions]

```plantuml
@startuml sm-01
[*] --> StateA : create
StateA --> StateB : event [guard]
StateB --> StateC : event
StateC --> [*] : terminate
@enduml
```

| State | Description | Entry Actions | Exit Actions |
|-------|-------------|---------------|--------------|

---

## 6. Business Rules

> Single source of truth for all business rules. UC flows reference rules by ID — do not re-state rules inline.

| ID | Statement | Linked UC(s) | REQ-TYPE | Source |
|----|-----------|--------------|----------|--------|
| BR-01 | | UC-01 | FR | |
| BR-02 | | UC-02, UC-03 | FR | |

> For formula-based rules, reference formula codes F-01, F-02 … (define formulas in `inputs/formulas.md`).

---

## 7. Non-Functional Requirements

> **List the project's actual measurable NFRs here. Use `docs/NFR.md` as a planning checklist; it supplies no approved numeric baseline.**

| ID | Category | Requirement | Measurement / source | Priority |
|----|----------|-------------|-----------|----------|
| REQ-PERF-001 | Performance | | {NFR-ID} / — | Must |
| REQ-SEC-001 | Security | | {NFR-ID} / — | Must |
| REQ-REL-001 | Reliability | | {NFR-ID} / — | Must |
| REQ-OBS-001 | Observability | | — | Should |

> Define applicable NFRs explicitly; do not inherit unspecified defaults.

---

## 8. Verification Matrix

| Requirement ID | Type | Description | Linked BO | Related NFR | Verified by |
|----------------|------|-------------|-----------|-----------|-------------|
| UC-01 | FR | | BO-01 | | Test plan ref |
| BR-01 | FR | | BO-02 | | |
| REQ-PERF-001 | NFR | | | {NFR-ID} | |

---

## 9. Appendices

### A. Role / Permission Matrix

| Role | UC-01 | UC-02 | UC-03 | … |
|------|-------|-------|-------|---|

### B. Screen Mockups / References

| Screen | UC | Location / Link |
|--------|----|-----------------|

### C. Data References

| Entity | Source System | Notes |
|--------|---------------|-------|

### D. Design vs. As-Built Gaps *(migration mode only)*

| Item | `[TARGET]` Requirement | Current Behavior | Gap |
|------|----------------------|------------------|-----|

### E. Status Codes & Error Messages

| Code | Meaning | User-Facing Message |
|------|---------|---------------------|

### F. Glossary

| Term | Definition |
|------|------------|
