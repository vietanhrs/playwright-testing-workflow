# Read Strategy: problem-statement

## Format

Structured markdown with required sections and exact headings. Controlled format.

### Required Sections

```
## Background Information (WHY do we need this?)
  ### 1. Facts
  ### 2. Problems of Current Facts
  ### 3. Business Value

## Stakeholders
  (markdown table: Role | Concern | Influence | Interest)

## Expectation / Proposal (WHAT do we want to do / have?)
  ### 1. General Expectation
  ### 2. Acceptance Criteria (A/C)
  ### 3. Success Criteria
```

## Extraction Rules

- **Stakeholders**: extract every row from the stakeholder table; infer Notes for uncertainty where missing
- **Current state**: read `Facts` + `Problems of Current Facts` for as-is description and pain points
- **Requirements signal**: read `General Expectation` + `Acceptance Criteria` sections
- **Success metrics**: read `Success Criteria` — these become measurable goals in the BR
- If a required section is missing or empty: flag as `[Needs Info: <section name>]`
- All extracted content must be written entirely in English, regardless of the original document language
- Do not invent content — if a section exists but is vague, flag it rather than inferring
