# Read Strategy: assumptions-constraints

## Format

Two markdown tables. Controlled format.

```markdown
## Assumptions

| # | Assumption | Source | Confirmed? |
|---|-----------|--------|------------|
| ASM-01 | ... | document — section | Yes / No |

## Constraints

| # | Constraint | Type | Notes |
|---|-----------|------|-------|
| CON-01 | ... | Technical / Performance / Scope / Regulatory / Budget | ... |
```

## Extraction Rules

- Use this file as the **base** — never duplicate entries already listed here
- After reading all other input files, merge any additional assumptions and constraints discovered
- Sequential IDs: continue from the highest existing ASM-xx / CON-xx number
- All extracted content must be written in English, regardless of the source language of the input documents
- Always cite source document and section when adding new entries
- Constraint `Type` must be one of: Technical / Performance / Scope / Regulatory / Budget
- If `Confirmed?` is `No`: treat the assumption as a candidate verifying question
