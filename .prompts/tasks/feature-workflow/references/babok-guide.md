# Business analysis authoring guide

Local authoring guidance informed by the BABOK knowledge areas. Use the canonical BA-standard templates linked from [the catalog](../CATALOG.md) for the required document structure.

---

## Knowledge Area Mapping

| KA | Workflow step | Output |
|----|-------------|--------|
| Elicitation & Collaboration (EC) | Gate (pre-step 50) | inputs in `50-strategy-analysis/inputs/` |
| Strategy Analysis (SA) | `step-50-strategy-analysis.md` | current-state, stakeholders, A&C, questions |
| Requirements Analysis & Design Definition (RADD) | `step-51-radd.md` | BRD, SRS (including NFRs) |
| Requirements Life Cycle Management (RLCM) | Implicit | Amendment Logs; shared review decision lifecycle |
| BA Planning & Monitoring | Implicit (Agile; not a formal step) | — |
| Solution Evaluation | Implicit (impact sessions; not a formal step) | — |

---

## Requirement Types (REQ-TYPE column)

| Code | BABOK Name | When to Use |
|------|------------|-------------|
| BR | Business Requirement | Objective or outcome the org needs; goes in BRD |
| SR | Stakeholder Requirement | What a stakeholder needs from the solution |
| FR | Functional Requirement | What the system must do; goes in SRS |
| NFR | Non-Functional Requirement | Quality attributes; goes in SRS §7 |
| TR | Transition Requirement | Needed only during migration/cutover; use `[TARGET]` to distinguish designed vs. implemented |

---

## BRD Authoring Rules

- BRD = business context. It answers "why" and "what" at the business level.
- No UI design, no implementation detail, no screen references.
- Business Objectives: SMART — specific, measurable, achievable, relevant, time-bound.
- Risks: use BR-RISK-xx (distinct from business rules, which use BR-xx in SRS).
  Risk Type (risk categories): Technological / Skills / Political / Business / Requirements.
- Scope: Phase 1 = MVP (minimum viable); Phase 2 = enhancement. Explicitly list out-of-scope.
- Define project-specific NFRs in the SRS. `docs/NFR.md` is a planning checklist, not an approved baseline.

---

## SRS Authoring Rules

Approve BRD scope before UX/screens. Author SRS after screens, in parallel with required Storybook previews; jointly approve SRS, screens and preview before BDD/API contract work.

### Structural Model

- Business-layer only: entity names, attributes (logical names only), relationships, multiplicity.
- No physical schema: no data types, no foreign keys, no indexes, no table names.
- Purpose: shared vocabulary. If a term is ambiguous (e.g. "Request" vs. "Job" vs. "Ticket"),
  model it here with its canonical name.
- Use PlantUML class diagram. One diagram per module; add sub-diagrams for complex subdomains.

### Use Cases

- Numbered UC-01, UC-02 … (sequence = authoring order; re-sequence only on major revision).
- Each UC corresponds to one user goal (an elementary business process).
- Field specs: include in the UC that first introduces the field; later UCs reference it.
- For `migration` mode: mark UCs implementing new behavior with `[TARGET]` prefix on affected steps.

### State Machines

- Mandatory when an entity has ≥3 states or its lifecycle spans ≥2 actors.
- States: noun phrases (Draft, Submitted, Approved, Rejected, Cancelled).
- Transitions: labeled with event + optional guard [condition].
- For `migration` mode: show both current states (solid lines) and target states (dashed, labeled `[TARGET]`).

### Business Rules

- BR-xx codes are the single reference. UC flows say "apply BR-01" — not re-state the rule.
- Statement: declarative, present-tense ("The system shall…" / "When X, then Y").
- IF/WHEN/THEN/ELSE pattern is acceptable for conditional rules.
- Formula references: cite formula codes F-xx (defined in `inputs/formulas.md`).

### Non-functional requirements

Define measurable targets, workload, verification method, and owner in SRS §7. There is no assumed baseline or separate delta document.

## Iteration Loop

Both SA and RADD are iterative:
```
produce draft → review shared decision cards → responsible owner answers → revise source → revalidate
```
BA authors and reviewers maintain one product review report at `docs/{project}/quality/srs-review/srs-review.md`. Preserve decision provenance, source revisions and resolution status.

---

## Migration Mode Specifics

- Existing observation reports may support strategy inputs; register them with type `code-audit`. Producing application code audits is outside this testing workflow.
- Use `[TARGET]` to mark requirements that are designed but not yet in the existing codebase.
- "Design vs. As-Built Gaps" appendix in SRS documents all `[TARGET]` items.
- Existing code observations are candidates, not approved business rules. Resolve intent with the responsible owner and record gaps in
  `docs/{project}/quality/srs-review/srs-review.md` instead.
