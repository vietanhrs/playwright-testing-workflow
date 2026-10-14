---
Version: 1.3.0
Last Updated: 2026-05-15
Description: PlantUML Use Case diagram generation rules. Used with step-02-business-solution.md.
Changelog: v1.3.0 — auto-download plantuml.jar from GitHub if missing (jar excluded from git); v1.2.0 — Java detection, install guide, plantuml.online fallback; v1.1.0 — switched from online encoding to local plantuml.jar generation
---

# Reference: PlantUML Use Case Diagram Generation Rules

---

## 1. Basic Structure & Notation

```plantuml
@startuml
left to right direction
skinparam defaultFontName Arial
skinparam ActorBorderColor #555555
skinparam UsecaseBorderColor #666666
skinparam UsecaseBackgroundColor #FFFFFF
skinparam ArrowColor #555555

actor "Actor Name" as A1

rectangle "System Name" {
  usecase "Use Case 1" as UC1
  usecase "Use Case 2" as UC2
}

A1 --> UC1
A1 --> UC2
@enduml
```

### Notation Table

| UML Element | PlantUML Syntax | Notes |
|---|---|---|
| Actor | `actor "Name" as Alias` | External role that interacts with the system |
| Use Case | `usecase "Name" as Alias` or `(Name)` | Action or goal the system fulfils |
| System Boundary | `rectangle "System Name" { ... }` | Groups all use cases inside the system scope |
| Association | `Actor --> UseCase` | Actor initiates or participates in the use case |
| Include | `UC1 ..> UC2 : <<include>>` | UC1 **always** calls UC2 as a sub-step |
| Extend | `UC1 ..> UC2 : <<extend>>` | UC2 **optionally** extends UC1 under a condition |
| Generalization (Actor) | `Actor2 --|> Actor1` | Actor2 inherits all use cases of Actor1 |
| Generalization (UC) | `UC2 --|> UC1` | UC2 is a specialised version of UC1 |
| Note | `note right of UC1 : text` | Annotation on a use case or actor |

---

## 2. Standard Skinparam

```plantuml
skinparam defaultFontName Arial
skinparam ActorBorderColor #555555
skinparam ActorBackgroundColor #FFFFFF
skinparam UsecaseBorderColor #666666
skinparam UsecaseBackgroundColor #FFFFFF
skinparam ArrowColor #555555
```

> Use `left to right direction` (default) for most diagrams. Switch to `top to bottom direction` only when there are many actors arranged vertically.

---

## 3. Example: Basic Use Case Diagram

```plantuml
@startuml
left to right direction
skinparam defaultFontName Arial
skinparam UsecaseBackgroundColor #FFFFFF
skinparam UsecaseBorderColor #666666
skinparam ActorBorderColor #555555
skinparam ArrowColor #555555

actor "User" as User
actor "Admin" as Admin
actor "System" as System

rectangle "Trade Record Management" {
  usecase "View trade records" as UC1
  usecase "Edit trade record" as UC2
  usecase "Submit change request" as UC3
  usecase "Approve change request" as UC4
  usecase "Auto-lock record" as UC5
}

User --> UC1
User --> UC2
User --> UC3
Admin --> UC4
System --> UC5

UC2 ..> UC3 : <<extend>>
UC4 ..> UC5 : <<include>>
@enduml
```

---

## 4. Example: Include & Extend

```plantuml
@startuml
left to right direction
skinparam defaultFontName Arial

actor "Editor" as E
actor "Approver" as A

rectangle "Approval Workflow" {
  usecase "Edit record" as UC1
  usecase "Validate fields" as UC2
  usecase "Submit for approval" as UC3
  usecase "Notify approver" as UC4
  usecase "Approve" as UC5
  usecase "Reject" as UC6
}

E --> UC1
E --> UC3
A --> UC5
A --> UC6

UC1 ..> UC2 : <<include>>
UC3 ..> UC4 : <<include>>
UC5 ..> UC6 : <<extend>>
@enduml
```

> **Include vs Extend:**
> - `<<include>>`: the base UC **always** executes the included UC — mandatory sub-flow
> - `<<extend>>`: the extending UC **optionally** runs — triggered only under a specific condition

---

## 5. Example: Actor Generalization

```plantuml
@startuml
left to right direction
skinparam defaultFontName Arial

actor "User" as User
actor "Admin" as Admin
actor "Super Admin" as SA

Admin --|> User
SA --|> Admin

rectangle "System" {
  usecase "View data" as UC1
  usecase "Edit data" as UC2
  usecase "Manage users" as UC3
  usecase "Configure system" as UC4
}

User --> UC1
Admin --> UC2
Admin --> UC3
SA --> UC4
@enduml
```

> `Admin --|> User` means Admin inherits all of User's use cases. Show inherited associations only when they add clarity — omit them if the diagram becomes cluttered.

---

## 6. When to Use Use Case Diagrams

- **Recommended** when there are ≥3 actors — helps identify who does what at a glance
- **Skip** for single-actor features — a scenario table is clearer
- Focus on **external behaviour** (what actors can do), not internal system steps (those belong in BP)

---

## 7. Embedding Diagrams

Write diagrams as inline PlantUML code blocks directly in the Markdown document. No separate `.puml` files, no SVG generation, no Java required.

````markdown
```plantuml
@startuml
left to right direction
actor "Programme Manager" as PM
actor "System" as SYS
rectangle "Module" {
  usecase "UC1: Submit request" as UC1
  usecase "UC2: Review request" as UC2
}
PM --> UC1
SYS --> UC2
@enduml
```
````

**Rendering:**
- **issue tracker (self-hosted):** renders natively — no setup needed.
- **Editor preview:** use an available diagram renderer or generate SVG locally.

---

## 8. Best Practices

- **Name use cases as verb phrases:** "Submit change request", not "Change Request Submission"
- **Write labels in English:** All actor and use case names must be in English
- **One system boundary per diagram:** If there are multiple systems, draw separate diagrams
- **Keep it high-level:** Use cases map to BS scenarios — do not model individual UI steps
- **Limit to ~7 use cases per diagram:** Beyond that, split into sub-diagrams by domain area
- **No emoji in labels:** PlantUML handles emoji inconsistently — use descriptive text
- **Alias all elements:** `as UC1`, `as A1` — makes relationship lines shorter and readable
- **Use `left to right direction`** as default — more compact than top-to-bottom for most cases

---

> Version: 1.3.0 | Last Updated: 2026-06-11
> Reference for: step-02-business-solution.md
