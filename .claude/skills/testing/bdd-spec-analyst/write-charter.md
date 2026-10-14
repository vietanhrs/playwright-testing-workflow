# Skill: normalize any spec into the canonical Feature Charter

The charter is the **one standard form every spec is reduced to** — so downstream
phases never re-parse a bespoke layout, and so gaps surface as you try to fill it.
Filling the charter *is* the analysis: a cell you cannot source from the spec becomes
a `BUG-SPEC-*` (via `spec-issue-reporter.md`), never a guess.

## ID scheme (two-way traceability)
- `AC-<MODULE>-<NN>` — a normalized acceptance criterion (QE phrasing of a checkable
  outcome). `<MODULE>` = the same uppercase code the feature's `@TC-<MODULE>-*` will use.
- `OQ-<N>` — an open question that blocks filling a cell.
- `BUG-SPEC-<NNN>` — a spec issue (defined in `spec-issues.md`; the charter only references it).
- Downstream: `bdd-feature-writer` creates one `@TC-<MODULE>-<NNN>` scenario per AC and
  cites the `AC-<MODULE>-<NN>` in a `# ac:` comment, so: issue → AC → @TC → `# oracle:`.

## Oracle types (platform-agnostic — the category is fixed, the mechanism is resolved from the Platform)
Every AC's `Then` must be one of these **observable categories**; an outcome you cannot
observe is an **UNTESTABLE** finding. Record the feature's **Platform** in the charter
header — it decides *how* each category is observed, not *which* categories exist. The
analyst names the category + the expected observable, never the driver.

| Category | Observes | Web | Mobile (e.g. Flutter/native) |
|---|---|---|---|
| **UI**    | user-visible render / state / gating | DOM (Playwright locator) | widget tree (ValueKey / Appium) |
| **API**   | request/response contract of a call | HTTP intercept | HTTP intercept / native bridge |
| **DATA**  | persisted / server-truth read-back | via BFF / API / DB | via BFF / API / app store |
| **NOTIF** | notification / side-effect / event | toast / email / telemetry | push / toast / telemetry |

Resolve the Platform from the project/ticket (a web ticket → UI means DOM; a mobile ticket
→ UI means the widget tree). Same charter, different downstream driver.

## Procedure
1. **Read sources** (`read-sources.md`) — issue description + linked repo specs + pasted
   specs. List every source; a source you couldn't read → `OQ-*`, not a filled cell.
2. **Fill the charter top-down** from the template below. For each cell, derive from a
   cited source (`issue §…` / `docs/<project>/…§…` / `pasted:<name>`). While filling, run
   the 6 dimensions **and the Completeness checklist** (`analyze-spec.md`): a cell that is
   missing/ambiguous/contradictory/unobservable/undefined-data → leave it blank and put the
   `BUG-SPEC-*` id in its `Gap?` column. **Don't invent the cell to make the charter look
   complete.** Each section's "complete when" rule (a blank/failed cell → `BUG-SPEC-*`):

   | Section | Complete when |
   |---|---|
   | §1 Mission | business outcome + actor + trigger all stated |
   | §2 Actors/scope | who is allowed **and** who is denied |
   | §3 Acceptance criteria | every applicable catalog group (`test-design-techniques.md §4`) has a happy **and** an unhappy AC |
   | §4 Rules & data | each rule states **all** branches; each field has type/range/format/required/default |
   | §5 States | each state lists its transitions + triggers (or "N/A stateless") |
   | §6 Error & edge | each invalid input / denied permission / system failure has an observable result |
   | §7 Mockup | **UI feature has a UI/UX mockup (HTML preferred)** showing layout/elements/states/labels — absent → MISSING Level A |
   | §7 Oracle | every AC outcome is observable (UI/API/DATA/NOTIF), else `UNTESTABLE` |
3. **Normalize each checkable outcome to one AC** with an observable `Then`. Split a
   compound requirement into separate ACs (one oracle each).
4. **Verdict:** count Level-A (blocking) issues. 0 open → `ready-for-test`; else `draft`.
5. **Write** `charter.md`; then hand the gaps to `spec-issue-reporter.md` →
   `spec-review-for-ba.md`.

## Template — write to `docs/<project>/spec-review/<feature>/charter.md`
```markdown
# Feature Charter — #<iid> <title>

- **Project:** <project>   ·   **Platform:** web | mobile | api | web+mobile   ·   **Module:** <MODULE>
- **Source:** <tracker issue url  |  "direct spec — no ticket"  |  "pasted spec">   ·   **Epic:** <url/id or —>   ·   **Status:** draft | ready-for-test | signed-off
- **Analyst:** bdd-spec-analyst   ·   **Date:** <yyyy-mm-dd>
- **Spec sources normalized:** <issue #iid · docs/<project>/…§… · pasted:<name>>  (a source that could not be read → listed in §8 as OQ, not filled)

## 1. Mission
<One sentence: the business outcome this feature delivers, for which actor.>

## 2. Actors & scope
- Actors/roles: <…>
- In scope: <…>   ·   Out of scope: <…>

## 3. Acceptance criteria (normalized)
| AC-ID | Given (state/precondition) | When (action) | Then (observable outcome) | Source | Oracle | Gap? |
|---|---|---|---|---|---|---|
| AC-<MOD>-01 | … | … | … | issue §… / doc §… | UI/API/DATA/NOTIF | — or BUG-SPEC-001 |

## 4. Business rules & data
| Rule / field | Definition (derived, quoted) | Values / constraints / boundaries | Source | Gap? |
|---|---|---|---|---|
| … | … | … | … | — or BUG-SPEC-00n |

## 5. States & transitions
<state machine / lifecycle if stateful, else "N/A (stateless)">

## 6. Error & edge cases
<enumerated failure/edge outcomes with their observable result, or "spec silent → OQ-n">

## 7. Oracle, mockup & environment notes
- **UI/UX mockup:** <link to HTML mockup | image/Figma | ⚠️ MISSING → BUG-SPEC-<n> (Level A for a UI feature)>
- Oracles available per AC: UI / API / DATA / NOTIF  (observed per the Platform above).
- Env / data / role needed to verify: <role(s), seeded data, flags>.

## 8. Open questions (for BA/PO)
| OQ-ID | Question | Blocks | Level |
|---|---|---|---|
| OQ-1 | … | AC-<MOD>-0n | A/B/C |

## 9. Readiness verdict
- Level-A (blocking) issues OPEN: <n>  →  <NOT ready | READY> for bdd-feature-writer.
- Traceability: each AC above becomes one `@TC-<MODULE>-<NNN>` citing its `AC-<MODULE>-<NN>`.
```

## Report shape
```
Charter #<iid> — <title>   project:<p> module:<MOD>
  ACs: <n>   rules: <n>   OQs: <n>   spec-issues: A<n> B<n> C<n>
  sources: <issue, docs/…, pasted:…>   unreadable: <listed as OQ or "none">
  verdict: READY | NOT-ready (Level-A open: <n>)
  written: charter.md · spec-issues.md · SPEC-REVIEW-for-BA.md
Next → BA/PO answer SPEC-REVIEW-for-BA.md; then bdd-feature-writer reads charter.md
```
