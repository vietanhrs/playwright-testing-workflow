# Read Strategy: qa

## Format

Q:/A: pairs. Controlled format.

```
Q: question text

A: answer text

---

Q: next question text

A: next answer text
```

Rules:
- Each pair opens with `Q:` on its own line
- One blank line between `Q:` and `A:` within the same pair
- HR (`---`) on its own line, blank line before and after, between consecutive pairs
- No headings, bullets, or other content between pairs

## Extraction Rules

- Extract every Q/A pair as a confirmed stakeholder knowledge item
- Treat each `A:` as authoritative evidence — use it to resolve entries in `verifying-questions.md`
- If `A:` is empty or absent: flag that question as unanswered; add to `verifying-questions.md` if not already present
- Q/A answers take precedence over unconfirmed assumptions — if an answer contradicts an ASM-xx entry, note the conflict explicitly
