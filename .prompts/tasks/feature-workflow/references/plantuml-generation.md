---
Version: 1.4.0
Last Updated: 2026-05-15
Description: PlantUML Activity Swimlane generation rules. Used with step-03-business-process.md.
Changelog: v1.4.0 — auto-download plantuml.jar from GitHub if missing (jar excluded from git); v1.3.0 — Java detection, install guide, plantuml.online fallback; v1.2.0 — switched from online encoding to local plantuml.jar generation
---

# Reference: PlantUML Activity Swimlane Generation Rules

---

## 1. Basic Structure & Notation

```plantuml
@startuml
skinparam defaultFontName Arial
skinparam ArrowColor #555555
skinparam ActivityBorderColor #666666
skinparam ActivityBackgroundColor #FFFFFF

|Actor 1|
start
:1. Task name;

|Actor 2|
:2. Task name;
stop
@enduml
```

### Notation Table

| UML Element | PlantUML Syntax | Notes |
|---|---|---|
| Swimlane (Partition) | `\|Actor Name\|` | All nodes below belong to this lane until a new lane is declared |
| Action / Activity | `:Label;` | Starts with `:`, ends with `;` |
| Initial Node | `start` | Place immediately after the first lane |
| Activity Final Node | `stop` | Ends the entire activity — bulls-eye symbol |
| Flow Final Node | `detach` | Ends **one branch** without stopping the entire activity |
| Decision Node | `if (condition?) then (yes-label)` | Main flow goes into `then` |
| Guard Condition | Label in brackets: `then ([Condition met])` | Describes branching condition per UML standard |
| Merge Node | `endif` | Convergence point for decision branches — implicit in PlantUML |
| Fork Node | `fork` / `fork again` | Splits flow into multiple parallel branches |
| Join Node | `end fork` | Waits for ALL parallel branches to complete before continuing |
| Loop | `repeat` ... `repeat while (cond?) is (yes-label)` | |
| Note | `note right: text` or `note left: text` | Place after the activity that needs annotation |
| Line break in label | `\n` | `:Task line 1\nline 2;` |

---

## 2. Standard Skinparam

```plantuml
skinparam defaultFontName Arial
skinparam ArrowColor #555555
skinparam ActivityBorderColor #666666
skinparam ActivityBackgroundColor #FFFFFF
skinparam swimlaneWidth 200
```

> `swimlaneWidth`: Increase to `250–300` when lane names are long or there are many lanes, to prevent label truncation.

---

## 3. Example: Decision with Guard Conditions

```plantuml
@startuml
skinparam defaultFontName Arial

|Employee|
start
:1. Submit request form;
:2. Send form;

|Manager|
:3. Review request;
if (Eligible?) then ([Yes])
  :4. Approve;
  stop
else ([No])
  :4b. Reject & record reason;
  |Employee|
  :5. Receive rejection notice;
  stop
endif
@enduml
```

> **Merge Node:** `endif` acts as a Merge Node — converging branches back to a single flow when neither branch ends with `stop`.

---

## 4. Example: Loop (repeat/while)

```plantuml
@startuml
skinparam defaultFontName Arial

|Field Team|
start
repeat
  :1. Travel to survey point;
  :2. Collect data;
  if (Network available?) then ([Yes])
    :3a. Send immediately;
  else ([No])
    :3b. Save offline;
  endif
repeat while (More points remaining?) is ([Yes])
-> [No];

|System|
:4. Sync offline data;
stop
@enduml
```

---

## 5. Example: Parallel Fork / Join

Use when multiple tasks can run **simultaneously** (equivalent to AND-gateway in BPMN). `end fork` = Join Node — waits for all branches to complete.

```plantuml
@startuml
skinparam defaultFontName Arial

|System|
start
:1. Receive order request;

fork
  |Warehouse|
  :2a. Check stock availability;
fork again
  |Accounting|
  :2b. Check credit status;
end fork

|Manager|
:3. Review results;
if (All conditions met?) then ([Yes])
  :4. Confirm order;
  stop
else ([No])
  :4b. Reject order;
  stop
endif
@enduml
```

---

## 6. Example: Flow Final — Terminating a Single Branch (`detach`)

Use when an error or exception branch ends **within that lane** without stopping the entire activity (Flow Final Node in UML).

```plantuml
@startuml
skinparam defaultFontName Arial

|System|
start
:1. Call external API;
if (API responded?) then ([Yes])
  :2. Process data;
else ([No])
  :2b. Log error;
  note right: Flow Final — only this branch terminates
  detach
endif

:3. Save result;
stop
@enduml
```

> **`stop` vs `detach`:**
> - `stop` = Activity Final Node: ends the entire activity (bulls-eye ⊙)
> - `detach` = Flow Final Node: ends only the current branch; the main flow continues

---

## 7. Lane Switching Rules

- Write `|Actor Name|` at any point to switch to a different lane
- Lane switches work inside `if/else/endif`, `repeat/while`, and `fork/end fork` blocks
- Actor names must be **consistent** throughout (same spelling, same casing) — a different name creates a new lane

```plantuml
@startuml
skinparam defaultFontName Arial

|System|
start
:1. Auto-process;

|User|
:2. Manual review;
if (Valid?) then ([Yes])
  |System|
  :3a. Save record;
  |User|
  :4. Confirm;
  stop
else ([No])
  |System|
  :3b. Reject;
  stop
endif
@enduml
```

---

## 8. Embedding Diagrams

Write diagrams as inline PlantUML code blocks directly in the Markdown document. No separate `.puml` files, no SVG generation, no Java required.

````markdown
```plantuml
@startuml
skinparam defaultFontName Arial
|Actor|
start
:Step 1;
stop
@enduml
```
````

**Rendering:**
- **Repository viewer:** check its diagram support; export SVG when native rendering is unavailable.
- **Editor preview:** use an available diagram renderer or generate SVG locally.

---

## 9. Best Practices

- **Numbered task labels:** `:1. Task name;` to match the step numbers in the BP Description Table
- **Explicit guard conditions:** Always label `then` and `else` branches — `then ([Approved])` rather than leaving them blank
- **Use the right terminator:** `stop` for normal end-of-process; `detach` for error or exception branches
- **Fork/Join for true concurrency:** Use `fork/end fork` instead of sequential listing when steps genuinely run in parallel
- **No emoji in labels:** PlantUML handles emoji inconsistently — use descriptive text instead
- **Break long labels:** Use `\n` when a label exceeds ~25 characters
- **Consistent lane names:** Use English names only (`|System|`) and keep it throughout — a different name creates a new lane
- **swimlaneWidth:** Increase to 250–300 when lane names are long or there are 4+ lanes

---

> Version: 1.5.0 | Last Updated: 2026-06-11
> Reference for: step-03-business-process.md
