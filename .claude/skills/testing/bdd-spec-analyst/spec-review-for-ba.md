# Skill: write SPEC-REVIEW-for-BA.md (the BA/PO digest)

The deliverable BA/PO actually read and answer. A **digest** of `spec-issues.md` — it
re-analyzes nothing and invents no id: every question maps to one existing `BUG-SPEC-*`
or `OQ-*`. Business-readable; no code identifiers, no test jargon.

## Shape
- Group questions by **blocking level**, not by type:
  - **A — Blocking 🔴** (test design cannot start until answered)
  - **B — Clarify 🟠** (a value/branch to confirm)
  - **C — Minor 🟡** (wording/consistency)
- Number questions `Q1, Q2, …` continuously across groups.
- Each question: **❓ Question** (plain language) · **📌 Evidence** (the quote + where) ·
  **✍️ Answer:** (an empty line for BA/PO) · a trailing `(BUG-SPEC-00n)` trace tag.
- Every Level-A `BUG-SPEC-*` in `spec-issues.md` MUST appear as a Group-A question.

## Template
```markdown
# Spec review for BA/PO — #<iid> <title>

> Please answer the ✍️ lines below. We turn your answers into the tested behaviour.
> Nothing in Group A can be tested until it is resolved.

**Status:** <n> blocking · <n> to clarify · <n> minor   ·   Feature: <project>/<feature>
Normalized charter: `charter.md` (please skim §3 Acceptance criteria — that is what we will test).

## A — Blocking 🔴
### Q1. <question in plain language>
- 📌 Evidence: "<quote>" — <where: issue §… / doc §…>
- Why it blocks: <the outcome we cannot verify without it>
- ✍️ Answer:
  \_\_\_\_
- <sub-note: options if it is a business decision — "either X or Y">   (BUG-SPEC-001)

## B — Clarify 🟠
### Q2. …
- 📌 Evidence: …
- ✍️ Answer:
  \_\_\_\_
   (BUG-SPEC-004)

## C — Minor 🟡
### Q3. …
- ✍️ Answer:    (BUG-SPEC-007)

## Answered / resolved since last review
- ✅ <BUG-SPEC-00n>: <one line — resolved by …>  (only appears after a rescan)
```

## Rules
- **Digest only** — no new analysis, no id you didn't get from `spec-issues.md`. A withdrawn
  or not-a-bug item never becomes a question.
- **Plain language.** Say "requests longer than 3 days", not `duration > 3 && status==PENDING`.
  No file paths, no `AC-*`/`@TC-*` codes in the question body (keep them in the trace tag).
- **Owner is BA/PO** for every question — this file never routes to Dev/tech.
- **⚠️ flag** money / approval / permission / data-privacy questions (higher stakes to get wrong).
- **Rescan:** remove resolved questions from A/B/C, renumber `Q*` continuously, and list them
  under "Answered / resolved since last review" with the resolving evidence. The digest shows
  only OPEN questions.
