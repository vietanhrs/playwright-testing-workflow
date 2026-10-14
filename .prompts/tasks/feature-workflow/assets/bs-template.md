<!-- Template Reference: BS-skill.md | Version 2.0 -->

# [BS] — [Module Name]

---

## Metadata

| Field | Value |
|-------|-------|
| **Module** | [Module Name] |
| **Document status** | `DRAFT` |
| **Document owner** | [Author Name] |
| **Reviewer(s)** | [Reviewer Name]|
| **Version** | 0.1 |
| **Last updated** | YYYY-MM-DD |

### Amendment Log

| Date | Epic | Author | Summary |
|------|------|--------|---------|
| YYYY-MM-DD | [Epic ID] | [Author Name] | Initial draft — [one-line summary: baseline build from code audit + epic additions] |

### Approvals

| Role | Name | Status | Date |
|------|------|--------|------|
| PM | [PM Name] | Approved / Pending | |
| PO | [PO Name] | Approved / Pending | |
| Solution Architect | [SA Name] | Approved / Pending | |

---

## Product Requirements — Feature Status

> Sourced from full code audit (YYYY-MM-DD). Status reflects what is **currently in the codebase**, independent of documentation state.
>
> Legend: ✅ Implemented · 🚧 Planned ({epic-id}) · 💡 Future Enhancement · **BL Ref** links to Business Logic section

<!-- One <details> block per Feature Group. Feature Group = functional domain (e.g. "Sourcing & Screening", "Offer Management"). -->
<!-- Add · 🚧 {epic-id} to a group's <summary> when it contains any 🚧 Planned row. -->
<!-- # is a sequential counter across ALL groups — do not reset per group. -->
<!-- Columns: # | Feature | Description | Platform | Status | Limitations & Improvement Notes | BL Ref -->

<details>
<summary><strong>[Feature Group A]</strong> (N)</summary>

| # | Feature | Description | Platform | Status | Limitations & Improvement Notes | BL Ref |
|---|---------|-------------|----------|--------|----------------------------------|--------|
| 1 | [Feature name] | [What it does for the user — action-oriented, not technical] | Mobile + Web | ✅ Implemented | [Known gaps, UX friction, or technical constraints observed in code] | |
| 2 | [Feature name] | [Description] | Backend | 💡 Future Enhancement | [Why this gap was identified — compliance requirement / user friction / partner ask] | |

</details>

<details>
<summary><strong>[Feature Group B]</strong> (N) · 🚧 {epic-id}</summary>

| # | Feature | Description | Platform | Status | Limitations & Improvement Notes | BL Ref |
|---|---------|-------------|----------|--------|----------------------------------|--------|
| 3 | [Existing feature] | [Description] | Mobile | ✅ Implemented | [Limitations] | |
| 4 | [Existing feature being extended] | [Original description; extension: adds [X]] | Mobile | ✅ Implemented + 🚧 Planned ({epic-id}) | [Original limitations + note on planned extension] | BL-01 |
| 5 | [New feature — added by this epic] | [Description] | Mobile | 🚧 Planned ({epic-id}) | [Known constraints or open questions] | BL-02, BL-03 |
| 6 | [Feature name] | [Description] | Web | 💡 Future Enhancement | [Why deferred] | |

</details>

---

## Objectives

- [Main objective — what the module enables; state expected outcomes, not technical steps]
- [Goal for a specific stakeholder or workflow]

---

## Background

- [Current system state — what exists today and the key constraints]
- [Known gap or pain point driving this module]
- [Partner or compliance context, if applicable]
- The current system does not yet support [gap addressed by this epic]. *({epic-id})*

---

## Business Scenarios

<!-- Single collapsible block wrapping the entire scenario table. -->
<!-- E-n numbering is sequential across the whole document. Never reset. -->
<!-- Format B (actor flow) shown below. For Format C (painpoint), see references/bs-guide.md. -->

<details>
<summary>E-1 to E-N — Business Scenarios by Actor</summary>

| # | Usecase | Actor | Scenarios | Proposed Solution | Notes |
|---|---------|-------|-----------|-------------------|-------|
| E-1 | [Usecase name — existing] | [Actor] | **Scen1 — Happy path:** [Step-by-step flow]<br><br>**Scen2 — Failure case:** [What goes wrong and what happens] | - [Solution element 1]<br>- [Solution element 2]<br>- Error case: [How failure is handled] | [Constraint or implementation note] |
| E-2 | [Usecase name — planned by this epic] | [Actor] | **Scen1 — Happy path:** [Step-by-step flow]<br><br>**Scen2 — Validation failure:** [Description]<br><br>**Scen3 — Edge case:** [Description] | - [Proposed solution element 1]<br>- [Proposed solution element 2] | [Note] |

</details>

---

## Business Logic / Calculation Formulas

<!-- Baseline rules (pre-existing, not tied to any specific epic) use a plain heading. -->
<!-- Each epic appends its own named sub-section: **Business Rules — [Topic]** *({epic-id})* -->
<!-- BL-nn numbering is sequential across the whole document. Never reuse a number. -->

**[Baseline rule set description — e.g. "Eligibility Rules & Thresholds"]**

- **BL-01 ([Label]):** [Rule or formula description]
- **BL-02 ([Label]):** [Condition or threshold with exact values]

---

**Business Rules — [Topic] *({epic-id})***

- **BL-03 ([Label]):** [New rule introduced by this epic. State the condition, the outcome, and any edge cases.]
- **BL-04 ([Label]):** [New rule. If conditional logic is involved, describe the trigger and all branches.]

---

## Out of Scope

- [Item 1 — state what will not be done and why]
- [Item 2]

---

## Reference Documents

- [Business Research — {epic-id}](../../../epics/[epic-folder]/00-business-research/outputs/business-research-customer.md)
- [Epic Tracker — {epic-id}]([link to epic ticket])
