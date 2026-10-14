# BS Writing Guide

---

## Checklist Before Writing BS

- [ ] Have the corresponding **BR (Business Research)** document ← mandatory (or `{problem}` for quick mode)
- [ ] Fully identified the list of **Actors**
- [ ] Have the **EPIC** code and current status
- [ ] Ran the **source code audit** over `src/` and `docs/` to build the baseline (Step 5 / Phase A)
- [ ] Identified **Future Enhancements** — at least 2–3 gaps named with a rationale
- [ ] Every Product Requirements row has a **Status** value
- [ ] Business Scenarios cover happy path AND error/failure cases for every `🚧 Planned` feature
- [ ] BL Ref values are populated for rows governed by Business Logic rules
- [ ] Confirmed with the team about **Out of Scope**
- [ ] Have a **Reviewer** confirmed before changing status → APPROVED

---

## Status Taxonomy *(applies to Product Requirements rows)*

| Status | Meaning | When to use |
|--------|---------|-------------|
| `✅ Implemented` | In production code today; confirmed by code audit | Found by source audit in Phase A |
| `🚧 Planned ({epic-id})` | Committed to this epic / current release | New feature or picked-up Future Enhancement |
| `✅ Implemented + 🚧 Planned ({epic-id})` | Existing feature being extended by this epic | Existing row being partially modified |
| `💡 Future Enhancement` | Identified gap; not committed to any release | Code gap / UX friction / future-scoping |

**Status transitions across epics:**
- A `💡 Future Enhancement` picked up by a later epic → change to `🚧 Planned ({epic-id})`.
- After a `🚧 Planned` feature ships, the next code audit should update it to `✅ Implemented` (Amendment Log records the transition).
- Never delete a feature row — update its Status. The Amendment Log is the audit trail.

**Business Logic** does not use a Status column. Epic attribution is in the sub-section heading:
`**Business Rules — [Topic]** *({epic-id})*`

---

## Product Requirements — Feature Catalog

The Product Requirements section groups features into **Feature Groups** — functional domain clusters — each rendered as a collapsible `<details>` block.

**Columns:** `# | Feature | Description | Platform | Status | Limitations & Improvement Notes | BL Ref`

| Column | Purpose |
|--------|---------|
| `#` | Sequential integer across ALL groups in the document — never reset per group |
| `Feature` | Short, action-oriented name (e.g. "Candidate pipeline stage tracking") |
| `Description` | What the feature does in user terms — no technical implementation detail |
| `Platform` | Mobile / Web / Backend / All — where it is available |
| `Status` | One of the four values above |
| `Limitations & Improvement Notes` | Known gaps, UX friction, technical constraints; must be in English |
| `BL Ref` | Comma-separated BL-nn codes that govern this feature (blank if no rule applies) |

**Feature Group `<summary>` format:**
```
<summary><strong>[Group Name]</strong> (count)</summary>           ← no planned items
<summary><strong>[Group Name]</strong> (count) · 🚧 {epic-id}</summary>   ← has planned items
```

The count in parentheses reflects the total number of rows in that group (all statuses combined).

---

## Business Scenarios

Scenarios use **E-n numbering** (E-1, E-2, ...) sequential across the entire document. The entire scenario table is wrapped in a single collapsible `<details>` block with summary `E-1 to E-N — Business Scenarios by Actor`.

**Columns (Format B — most common):** `# | Usecase | Actor | Scenarios | Proposed Solution | Notes`

**Columns (Format C — payment/integration):** `# | Usecase | Actor | Scenario | Painpoint | Solution | Notes`

Every scenario row MUST include:
- At least one **happy path** scenario
- At least one **failure / error / edge case** scenario

---

## Business Logic

Rules use **BL-nn numbering** (BL-01, BL-02, ...) sequential across the entire document. Never reuse a number.

Rules are grouped into named sub-sections:
- **Baseline rules** (pre-existing, not epic-specific): plain heading, no tag
- **Per-epic rules**: `**Business Rules — [Topic]** *({epic-id})*`

Each rule is listed as: `- **BL-nn (Label):** [rule text]`

The rule text must be specific and actionable — describe the condition, the outcome, and every branch. Never write "handle appropriately".

---

## Selecting the Appropriate Scenarios Table Format

| Situation | Use Format |
|-----------|------------|
| Feature has many personas, complex UX flows | **Format B** (Business Scenarios by Actor) ← most common |
| Payment feature or system integration, need to clearly show painpoints | Format C (Scenarios with Painpoint) |

---

## Principles of Writing a Good Solution

1. **Baseline first** — build an accurate picture of what exists today before adding epic scope. The baseline must stand alone.
2. **Actionable** — do not write "handle appropriately"; every scenario must describe a concrete step-by-step flow.
3. **Happy path + Error case** — always describe both success and failure handling in Business Scenarios.
4. **BL Ref discipline** — every `🚧 Planned` feature that is governed by a rule must cite the BL-nn code; every cited BL-nn must exist in the Business Logic section.
5. **Future Enhancements must justify themselves** — every `💡 Future Enhancement` row includes a "why" in Limitations & Improvement Notes.
6. **Distinguish mandatory vs optional** — for forms/inputs, clearly state which fields are required.
7. **All documentation and outputs must be written entirely in English.** Limitations & Improvement Notes must be in English.

---

## Approval Process

BA writes (DRAFT) → Reviewer reviews → Document Status → APPROVED → proceed to Step 03.
