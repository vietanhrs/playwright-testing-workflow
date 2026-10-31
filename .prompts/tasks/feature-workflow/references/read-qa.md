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

- Extract Q/A pairs with their source revision and responsible stakeholder role; identify which answers are confirmed decisions
- Use confirmed answers to resolve decision cards in `docs/{project}/quality/srs-review/srs-review.md`
- If `A:` is empty or absent: flag that question as unanswered; add to `docs/{project}/quality/srs-review/srs-review.md` if not already present
- Confirmed stakeholder answers take precedence over unconfirmed assumptions — if an answer contradicts an ASM-xx entry, note the conflict explicitly
