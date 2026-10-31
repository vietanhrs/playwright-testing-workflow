# Reading Strategy — BRD

**Type code:** `brd`
**Use when:** an input file is a Business Requirements Document (any version, any language).

---

## What to Extract

When reading a file of type `brd`, extract in this order:

1. **Business Objectives** — every stated goal, KPI, or success criterion (BO-xx candidates)
2. **Scope** — explicitly in-scope and out-of-scope features or capabilities
3. **Stakeholders** — every named role, team, or external party; note their concern and influence
4. **Assumptions** — anything stated as "assumed", "expected", or taken for granted (ASM-xx candidates)
5. **Constraints** — hard limits on time, budget, technology, regulation, or data (CON-xx candidates)
6. **Risks** — stated risks, concerns, or dependencies with external parties
7. **Phasing** — any MVP / Phase 2 / future-phase distinctions
8. **Success Criteria** — measurable targets if present

## What to Ignore (for now)

- UI/screen descriptions (noted, not extracted into BRD output)
- Technical implementation details (noted as assumptions if they imply constraints)
- Appendices that are raw data tables (use as reference material only)

## Notes

- If the BRD is not in English, extract and translate all of the above — write extracted facts in English.
- Conflicting objectives: note the conflict; raise a gap in `docs/{project}/quality/srs-review/srs-review.md`.
- Missing success criteria: raise a gap — do not invent metrics.
