# Diagramming Guide — Path B (UML via PlantUML)

---

## Tool Choice

| Diagram Type | Tool | Renders in Markdown? | Notes |
|---|---|---|---|
| Use-case diagram | PlantUML | Via PlantUML server / plugin | Supported in VS Code + IntelliJ with plugin |
| Activity / swimlane | PlantUML | Via PlantUML server / plugin | Use for process flows; approximates BPMN swimlanes |
| State machine | PlantUML | Via PlantUML server / plugin | Mandatory for entity lifecycles |
| Class / structural | PlantUML | Via PlantUML server / plugin | Business-layer structural model |
| Flowchart | Mermaid | Native in GitHub / issue tracker | Use only for simple linear flows; no swimlane support |

> **Mermaid does NOT support BPMN spec.** It cannot render BPMN pools/lanes correctly.
> Use PlantUML `|actor|` swimlane notation for multi-actor process flows.
>
> **PlantUML fenced blocks** in `.md` files render if the viewer/editor has PlantUML support.
> For GitHub rendering without a plugin, export diagrams as SVG and embed as `![alt]({diagram-path}.svg)`.

---

## PlantUML — Activity Swimlane (Process Flow)

```plantuml
@startuml pf-example
|ActorA|
start
:Step 1 action;
|System|
:Receive request;
if (valid?) then (yes)
  :Process;
  |ActorA|
  :Confirm;
else (no)
  :Return error;
endif
stop
@enduml
```

Rules:
- One lane per distinct actor or system component
- Decision diamonds: `if (condition) then (yes) ... else (no) ... endif`
- Parallel flows: `fork ... fork again ... end fork`
- Keep lanes ≤5; split into sub-diagrams if more

---

## PlantUML — Use-Case Diagram

```plantuml
@startuml uc-example
left to right direction
actor "HR Admin" as HR
actor "Employee" as EMP
rectangle "Module" {
  usecase "UC-01 Submit Request" as UC01
  usecase "UC-02 Approve Request" as UC02
  usecase "UC-03 View Status" as UC03
}
EMP --> UC01
HR --> UC02
EMP --> UC03
UC01 ..> UC03 : <<include>>
@enduml
```

Stereotypes: `<<include>>` (always), `<<extend>>` (conditional).

---

## PlantUML — State Machine

```plantuml
@startuml sm-example
[*] --> Draft : create
Draft --> Submitted : submit [all fields valid]
Submitted --> Approved : approve
Submitted --> Rejected : reject
Approved --> [*] : close
Rejected --> Draft : revise
Rejected --> [*] : cancel
@enduml
```

Rules:
- States: noun/adjective phrase (Draft, Submitted, Approved)
- Transitions: `SourceState --> TargetState : event [guard]`
- Mark `[TARGET]` states with a note: `state "StateName [TARGET]" as STATE_NAME`
- Include terminal states `[*]` for object creation and destruction

---

## PlantUML — Class Diagram (Structural Model)

```plantuml
@startuml structural-example
!theme plain
hide circle

class RemoteRequest {
  +requestId
  +status
  +submittedAt
  +resolvedAt
}

class Employee {
  +employeeId
  +name
  +department
}

class Approver {
  +approverId
  +level
}

Employee "1" --> "many" RemoteRequest : submits
Approver "1" --> "many" RemoteRequest : reviews
@enduml
```

Rules:
- Attributes: logical names only (no data types, no `@Column`, no `_id` suffixes)
- Relationships: use `-->` with multiplicity labels and a verb phrase
- Business layer only — no join tables, no foreign key fields

---

## Mermaid — Flowchart (Simple Flows Only)

```mermaid
flowchart TD
  A[Start] --> B{Check condition}
  B -->|Yes| C[Action A]
  B -->|No| D[Action B]
  C --> E[End]
  D --> E
```

Use Mermaid only when:
- Single actor (no swimlanes needed)
- Simple linear/branching decision — no parallel paths
- GitHub-native rendering is required without a plugin

Do **not** use Mermaid for:
- Multi-actor flows (no swimlane support)
- State machines (limited expressiveness)
- BPMN-style notation
