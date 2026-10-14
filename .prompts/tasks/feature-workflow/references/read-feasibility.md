# Read Strategy: feasibility

## Format

Three sections with required structure. Controlled format.

```markdown
## Technical Feasibility

**Assessment:** ...

**Verdict:** Feasible / Partially Feasible / Not Feasible

---

## Economic Feasibility

**Estimated Costs:**
- ...

**Expected Benefits:**
- ...

**Verdict:** Feasible / Partially Feasible / Not Feasible

---

## Organizational Feasibility

**Assessment:** ...

**Verdict:** Feasible / Partially Feasible / Not Feasible
```

## Extraction Rules

- Extract the **Verdict** from each section — these are hard inputs for scope and constraint decisions
- Extract **Assessment** text for context in the BR background section
- If a Verdict is `Not Feasible` or `Partially Feasible`: surface it as a constraint (CON-xx) in the assumptions-constraints merge step
- If a section has no Verdict (not yet filled): note it as pending — do not invent a verdict
