<!-- Template Reference: BP-skill.md | Version: 1.0 -->
<!-- Must provide the corresponding BR and BS before writing BP. -->

# BP: [Business Process Name]

---

## 1. Metadata

| Field   | Value                        |
|---------|------------------------------|
| Status  | DRAFT                        |
| Module  | [Module Name]                |
| Author  | [Author Name]                |
| Date    | DD/MM/YYYY                   |
| Content | General BP, Basic BP 1, Basic BP 2 |

---

## 2. Approval Table

| Related Service    | Approvers                          |
|--------------------|------------------------------------|
| Business Reviewer  | [Business Reviewer Name]       |
| Technical Reviewer | [Technical Reviewer Name]        |

---

## 3. Amendment Log

| Date       | Epic             | PIC              | Note                              |
|------------|------------------|------------------|-----------------------------------|
| DD/MM/YYYY | [Epic ID]        | [Author Name]    | Initial draft                     |

---

## 4. General BP

### 4.1 Summary

| Field          | Value                                                         |
|----------------|---------------------------------------------------------------|
| BP Name        | [Overview process name — clear, concise]                |
| Actor          | [Ex: End User, System, AI Service, Human Reviewer, Admin]     |
| Goal           | [Main goal addressed by this process]                 |
| Pre-condition  | [Conditions that must be met before process starts]        |
| Post-condition | [System / user state after process ends]  |

### 4.2 AI Scope

| AI Scope Level                                      | Selected |
|-----------------------------------------------------|----------|
| No AI                                               |          |
| AI supports (suggests, recommends)                      |          |
| AI makes decision with human approval (HITL)        |          |
| AI auto-executes (fully automated)                |          |

### 4.3 Human-in-the-Loop (HITL)

> Fill out this section when AI Scope ≠ "No AI". If AI Scope = "No AI", enter "N/A".

| Field                   | Value                                                        |
|-------------------------|--------------------------------------------------------------|
| Human in Loop           | Yes / No / N/A                                             |
| HITL Position           | [Position in process requiring human review — specify step #]   |
| Decision Owner          | [Person/role bearing final decision responsibility]          |
| Override AI allowed?    | Yes / No — [Override condition if any]                    |
| When must human review? | [Mandatory condition/trigger for human review]           |

### 4.4 Business Workflow Diagram

```
Swimlane Diagram:
┌──────────────────────────────────────────────────────────────────┐
│ [Actor 1] │ ● Start → [Activity 1] → [Activity 2] → ◇ Decision? │
│           │                                  ↓ Yes       ↓ No    │
│ [Actor 2] │                          [Activity 3]   [Activity 4] │
│           │                                  ↓                   │
│ [Actor 3] │                          [Activity 5] → ◉ End        │
└──────────────────────────────────────────────────────────────────┘
```

### 4.5 Description Table

| #  | Actor       | Activity              | Description                                            | Notes                        |
|----|-------------|-----------------------|--------------------------------------------------------|------------------------------|
| 1  | [Actor 1]   | [Activity name]       | [What is the input, how it is processed, what is output] | [Exception / edge case]      |
| 2  | [Actor 2]   | [Activity name]       | [Detailed logic description]                                 | [Reference BR/BS if any]     |
| 3  | [System]    | [Activity name]       | [API call, validation, trigger]                     | [Error handling]             |

### 4.6 Validation Checklist

| #  | Validation Item                                                       | Status  |
|----|-----------------------------------------------------------------------|---------|
| 1  | All Actors in the diagram have clearly defined roles                | Pass / Fail |
| 2  | Every Decision point has sufficient branches (Yes/No or cases)            | Pass / Fail |
| 3  | AI Scope is determined and fits actual implementation          | Pass / Fail |
| 4  | HITL position and Decision Owner are defined (if AI involved)     | Pass / Fail |
| 5  | Happy path and exception flows are present in the diagram                    | Pass / Fail |
| 6  | Description Table matches Swimlane Diagram (step counts, actors, order) | Pass / Fail |
| 7  | Basic BPs cover all sub-processes of the General BP                  | Pass / Fail |
| 8  | Business Rules in each Basic BP do not conflict with each other                  | Pass / Fail |
| 9  | Traceability: each Basic BP maps back to a specific step in General BP  | Pass / Fail |
| 10 | Corresponding BR and BS documents were reviewed and linked in this BP        | Pass / Fail |

---

## 5. Basic BPs

> Each Basic BP is a detailed sub-process mapped from the General BP. Usually 2–5 Basic BPs.

### 5.1 Basic BP: [Sub-Process 1 Name]

> *Maps to step # [X] in General BP Swimlane Diagram.*

#### 5.1.1 Summary

| Field          | Value                                                         |
|----------------|---------------------------------------------------------------|
| BP Name        | [Sub-process name]                                             |
| Actor          | [Actors involved in this sub-process]                             |
| Goal           | [Specific goal of this sub-process]                        |
| Pre-condition  | [Condition to start sub-process]                           |
| Post-condition | [State after sub-process finishes]                  |

#### 5.1.2 AI Scope

| AI Scope Level                                      | Selected |
|-----------------------------------------------------|----------|
| No AI                                               |          |
| AI supports (suggests, recommends)                      |          |
| AI makes decision with human approval (HITL)        |          |
| AI auto-executes (fully automated)                |          |

#### 5.1.3 Business Workflow Diagram

```
Swimlane Diagram — [Sub-Process 1 Name]:
┌──────────────────────────────────────────────────────┐
│ [Actor 1] │ ● Start → [Step 1.1] → [Step 1.2]       │
│           │                            ↓              │
│ [Actor 2] │                    ◇ Condition?           │
│           │                  ↓ Yes        ↓ No        │
│ [System]  │              [Step 1.3]   [Step 1.4]      │
│           │                  ↓                        │
│ [Actor 1] │              ◉ End                        │
└──────────────────────────────────────────────────────┘
```

#### 5.1.4 Description Table

| #  | Actor       | Goal                       | Description                                              | Notes                    |
|----|-------------|----------------------------|----------------------------------------------------------|--------------------------|
| 1  | [Actor 1]   | [Step 1 goal]          | [Detailed description: input, process, output]                  | [Edge case if any]       |
| 2  | [Actor 2]   | [Step 2 goal]          | [Processing logic, API call, validation]                     | [Error handling]         |
| 3  | [System]    | [Step 3 goal]          | [Automatic or manual? What trigger?]                      | [Timeout / retry policy] |

#### 5.1.5 Business Rules

| BR#   | Details                                                                                          |
|-------|--------------------------------------------------------------------------------------------------|
| BR-01 | IF [condition A] THEN [action B] — [business reason explanation]                               |
| BR-02 | IF [condition C] THEN [action D], ELSE [action E]                                          |
| BR-03 | WHEN [event X occurs] AND [condition Y] THEN [trigger action Z]                               |

---

### 5.2 Basic BP: [Sub-Process 2 Name]

> *Maps to step # [Y] in General BP Swimlane Diagram.*

#### 5.2.1 Summary

| Field          | Value                                                         |
|----------------|---------------------------------------------------------------|
| BP Name        | [Sub-process 2 name]                                           |
| Actor          | [Involved actors]                                             |
| Goal           | [Specific goal]                                            |
| Pre-condition  | [Prerequisites]                                       |
| Post-condition | [State after completion]                              |

#### 5.2.2 AI Scope

| AI Scope Level                                      | Selected |
|-----------------------------------------------------|----------|
| No AI                                               |          |
| AI supports (suggests, recommends)                      |          |
| AI makes decision with human approval (HITL)        |          |
| AI auto-executes (fully automated)                |          |

#### 5.2.3 Business Workflow Diagram

```
Swimlane Diagram — [Sub-Process 2 Name]:
┌──────────────────────────────────────────────────────┐
│ [Actor 1] │ ● Start → [Step 2.1]                     │
│           │               ↓                           │
│ [Actor 2] │           [Step 2.2] → ◇ Condition?      │
│           │                      ↓ Yes     ↓ No       │
│ [System]  │                  [Step 2.3] [Step 2.4]    │
│           │                      ↓                    │
│ [Actor 1] │                  ◉ End                    │
└──────────────────────────────────────────────────────┘
```

#### 5.2.4 Description Table

| #  | Actor       | Goal                       | Description                                              | Notes                    |
|----|-------------|----------------------------|----------------------------------------------------------|--------------------------|
| 1  | [Actor 1]   | [Step 1 goal]          | [Detailed description]                                        | [Notes]                |
| 2  | [Actor 2]   | [Step 2 goal]          | [Processing logic]                                           | [Exception handling]     |
| 3  | [System]    | [Step 3 goal]          | [Automatic processing]                                         | [SLA / timeout]          |

#### 5.2.5 Business Rules

| BR#   | Details                                                                                          |
|-------|--------------------------------------------------------------------------------------------------|
| BR-01 | IF [condition] THEN [action]                                                                  |
| BR-02 | IF [condition] THEN [action], ELSE [action]                                                |

> Add next Basic BP if needed (5.3, 5.4, ...) — copy block from 5.1 or 5.2. Each Basic BP must map clearly to at least one step in the General BP.

---

## 6. Appendix & References

| Document Type     | Name / Link                          | Notes                              |
|-------------------|--------------------------------------|--------------------------------------|
| BR                | [Link to corresponding BR]                 | Business Research — mandatory      |
| BS                | [Link to corresponding BS]                 | Business Solution — mandatory      |
| Epic Tracker         | [Link to epic ticket]                    | Original ticket for the feature             |
| Technical Doc     | [Link Technical Design if any]     | Technical Design / API Spec          |
