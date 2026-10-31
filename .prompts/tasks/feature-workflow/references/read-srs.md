# Reading Strategy — SRS

**Type code:** `srs`
**Use when:** an input file is a Software Requirements Specification (any version, any language).

---

## What to Extract

When reading a file of type `srs`, extract in this order:

1. **Actors** — every user role or system that appears in use cases or diagrams
2. **Use Cases** — for each UC: name, actor, pre/postconditions, main flow summary, alternate flows,
   exceptions; note any field specs
3. **Business Rules** — every stated rule, constraint, or conditional logic found in UC flows or
   a dedicated rules section (BR-xx candidates)
4. **Process Flows** — multi-actor processes described as swimlanes, sequence diagrams, or step tables
5. **State Machines** — any lifecycle diagrams or tables describing entity states and transitions
6. **NFR statements** — performance targets, security requirements, availability SLAs, etc.
7. **Gaps and `[Needs information]` / `[TODO]` markers** — raise each as a gap in `docs/{project}/quality/srs-review/srs-review.md`

## Structural Notes

- If the SRS has a use-case diagram, note the UC boundaries for the structural model.
- If the SRS has entity/data models, extract entity names and relationships for the structural model
  (ignore physical column details).
- If the SRS has no state machine but describes stateful entities (e.g. "Request can be Pending,
  Approved, Rejected"), note them as candidates for a state machine in `docs/{project}/quality/srs-review/srs-review.md`.

## What to Ignore

- Screen mockup images (note that mockups exist; don't extract pixel details)
- Raw data tables in appendices unless they define a business rule or constraint
- Backend implementation comments (for example physical queries). Preserve approved API contract links as test-design inputs without treating implementation comments as business rules.

## Notes

- If the SRS is not in English, extract and translate all of the above — write extracted facts in English.
- Conflicting rules or flows: note the conflict; raise a gap.
- For `migration` mode: note any `[TARGET]` markers already present, and flag any UC flows that
  describe proposed behavior. Missing implementation is a target-readiness gap, not a reason to change the approved expected result.
