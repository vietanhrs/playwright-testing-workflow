# Reading Strategy — Code Audit

**Type code:** `code-audit`
**Use when:** an input file is the output of a code reverse-engineering or audit pass.

**Context:** Used in `migration` mode when existing code is the primary source of truth rather than
upstream documentation.

---

## What to Extract

When reading a file of type `code-audit`, extract in this order:

1. **Business entities** — classes, models, or DB tables that represent domain concepts
   (extract logical names; ignore ORM annotations, column types, indexes)
2. **Business rules in code** — conditionals, validations, hardcoded values that encode business
   logic (BR-xx candidates; note file/function location as source)
3. **Partner or tenant variations** — any branching on partner ID, client code, or config flag
   that implies different business behavior per partner (CON-xx / ASM-xx candidates)
4. **Hardcoded values** — magic strings, numeric limits, or enum values that are business-meaningful
   (raise as gaps if undocumented)
5. **Workflow states** — status fields, state enums, or transition methods (state machine candidates)
6. **External integrations** — API calls to other systems; note what data is exchanged
7. **Known gaps or TODOs** — comments in code flagging unimplemented, broken, or placeholder logic

## `[TARGET]` Convention

- Requirements that exist in design/specs but are NOT present in the audited code: mark `[TARGET]`.
- Requirements that ARE implemented in code: no marker needed.
- When evidence is ambiguous (partial implementation, feature-flag guarded): raise a gap.

## What to Ignore

- Method signatures, SQL queries, infrastructure config — unless they encode a business rule
- Test files (note test existence as evidence, don't extract test logic as requirements)
- Migration/seed scripts (check only for hardcoded business data)

## Notes

- Business rule extracted from code without corresponding documentation: raise a gap in
  `verifying-questions.md` asking for confirmation of intent.
- Do not invent business rules — if code behavior is unclear, raise a gap.
