# Read Strategy: glossary

## Format

Single markdown table. Controlled format.

```markdown
| Term | Definition | Source |
|------|------------|--------|
| ... | ... | ... |
```

## Extraction Rules

- Extract all rows where `Term` is non-empty; skip placeholder/empty rows
- Definitions must be business-facing — avoid technical implementation language at this stage
- When discovering new terms from other input files, note them for addition here; cite source
- If two inputs define the same term differently: flag the conflict as `[Conflict: <details>]` rather than silently picking one
- An empty glossary is valid — do not invent definitions
