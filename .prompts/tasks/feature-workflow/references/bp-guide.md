# BP Writing Guide

Business process method | Version 1.0

---

## Prerequisites

- Must have the corresponding **BR (Business Research)** before writing BP — BR provides market/customer context
- Must have the corresponding **BS (Business Solution)** before writing BP — BS provides the business solution
- Without these two documents, the BP will lack the basis to define workflows and business rules

---

## General BP vs Basic BP Structure

| Level | Purpose | Has Business Rules? | Description Table Column |
|-------|---------|--------------------|-----------------------|
| General BP | Overview process — main flow, main actors | No | Activity (activity name) |
| Basic BP | Detailed sub-process broken down from General BP | Yes | Goal (goal of the step) |

---

## Swimlane Diagram — Drawing Rules

- Rectangle `[ ]` = Activity
- Diamond `◇` = Decision point (clearly state Yes/No or branches)
- `●` = Start, `◉` = End
- Arrows `→ ↓` = Flow direction
- Activity must be in the correct lane of the Actor performing it
- Sequence numbers (#) and Actors in the Description Table must perfectly match the Swimlane Diagram

---

## AI Scope — Selection Guide

| Scope | When to use |
|-------|-------------|
| No AI | Completely manual process |
| AI supports | AI suggests, humans decide |
| AI + HITL | AI makes decisions but humans must approve before execution |
| AI auto-executes | AI is fully autonomous, no human intervention needed |

> Fill the HITL section when AI Scope ≠ "No AI". If AI Scope = "No AI", write "N/A".

---

## Business Rules — Writing Rules

- Each rule is an atomic, independent, testable logic unit
- Use IF/WHEN/THEN/ELSE syntax to clearly state conditions and actions
- Clearly state priority when rules may conflict with each other
- Business Rules are only placed at the **Basic BP level** — do not place at the General BP
- **All documentation and outputs must be written entirely in English.**

---

## Validation Checklist — How to Use

Complete the checklist in section 4.6 before changing the status from DRAFT to IN REVIEW. All items must Pass before submitting to the reviewer.

---

## Number of Basic BPs

Usually 2–5 Basic BPs depending on complexity. Each Basic BP must:
- Map clearly to at least one step in the General BP Swimlane Diagram
- Have its own Pre-condition and Post-condition
- Have its own Business Rules (do not share with another Basic BP)
