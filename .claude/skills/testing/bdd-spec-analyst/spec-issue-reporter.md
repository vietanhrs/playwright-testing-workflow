# Skill: write spec-issues.md (the detailed audit)

The audit trail behind the charter. One entry per finding, each a table so it is
scannable and every field is accounted for. Feeds `spec-review-for-ba.md` (the BA
digest references these `BUG-SPEC-*` ids — never invents new ones).

## ID + grouping
- `BUG-SPEC-<NNN>` — sequential, stable once assigned. The charter's `Gap?` cells and the
  BA digest reference these.
- Group by **type** (MISSING / AMBIGUOUS / CONTRADICTORY / UNTESTABLE / TRACE / DATA), not
  by severity. A `§0` matrix (type × level) sits at the top.

## Per-issue table (all 8 rows required)
```markdown
### BUG-SPEC-001 · <MISSING|AMBIGUOUS|CONTRADICTORY|UNTESTABLE|TRACE|DATA> · <A|B|C>
| Field | Content |
|---|---|
| Location | <source + §/heading/line — where it is (or should be)> |
| Quote | "<verbatim text from the spec>"  (or: "not stated in any source read") |
| Current | <what the spec says / fails to say now> |
| Expected / Question | <the specific edit or answer that would close it> |
| Blocks (test-impact) | <the one thing you cannot test — AC-<MOD>-0n has no derivable oracle / rule A vs B ambiguous> |
| Suggested fix | <concrete BA/PO edit — a value, a rule, a disambiguation> |
| Owner | BA/PO |
| Charter cell | <AC-<MOD>-0n / §4 rule "<name>" / §6 — which charter cell it blocks> |
```

## Rules
- **No fake finding** (`_shared/no-fake-finding.md`): `Quote` + `Blocks (test-impact)` are
  mandatory. An entry missing either is not a spec bug — drop it or make it a nit.
- **CONTRADICTORY** quotes **both** conflicting statements (two `Quote`/`Location` lines) and
  asks which is authoritative — never silently picks one.
- **MISSING** whose text is absent everywhere: `Quote = "not stated in any source read"` and
  the `Location` names where it *should* live, so absence is verifiable.
- **Don't fabricate the spec**: if the fix is a business decision, `Suggested fix` offers
  options ("either L1-only, or L1→L2 for >3 days — pick one"), not an invented rule.
- Severity/level per `analyze-spec.md` (A blocking / B clarify / C minor). Set the file's
  header flag `blocks_test_design: true` when ≥1 Level-A is OPEN.

## File skeleton
```markdown
# Spec issues — #<iid> <title>  (<project>/<feature>)

## 0. Summary (type × level)
| Type | A | B | C |
|---|---|---|---|
| MISSING | … | … | … |
| … | | | |
Blocks test design: <YES (n Level-A open) | NO>

## 1. MISSING
<BUG-SPEC tables>
## 2. AMBIGUOUS
## 3. CONTRADICTORY
## 4. UNTESTABLE
## 5. TRACE
## 6. DATA
## 7. Open questions (OQ-*)  — mirror the charter §8
| OQ-ID | Question | Blocks | Level |
```

## Rescan (`Action: rescan`)
Re-open each OPEN `BUG-SPEC-*` against the current spec on disk. If BA fixed it (the
`Expected/Question` is now satisfied — quote the new text as evidence), change its heading
to `### BUG-SPEC-001 · … · ✅ RESOLVED` + add `Resolved by: <source + date>`; keep it (audit
trail). Recompute §0. Only mark RESOLVED with real evidence — never infer.
