# Skill: evaluate the spec (6 quality dimensions)

Applied **while filling the charter** (`write-charter.md`), not as a separate pass.
Each dimension is a lens; a shortfall on any lens for a charter cell becomes a `QD-*`
decision or `TS-*` correction recorded via [the shared review method](spec-review-report.md). You judge the
*content*, never expected section numbers.

## The 6 dimensions → issue types

| Dimension | Ask, per AC / rule / field | Type when it fails |
|---|---|---|
| **Completeness** | Is a needed rule / branch / value / actor absent? Does the happy path have its unhappy counterpart? | `MISSING` |
| **Unambiguity** | Can this be read more than one way? ("fast", "recent", "if invalid" without defining which) | `AMBIGUOUS` |
| **Consistency** | Does it contradict another statement in the same issue or a linked spec? (two thresholds, two names for one state) | `CONTRADICTORY` |
| **Testability** | Is the outcome **observable** (UI/API/DATA/NOTIF) and the expected value **derivable**? Or only "works correctly"? | `UNTESTABLE` |
| **Traceability** | Does every AC trace to a stated need, and every stated need to an AC? Orphans either way. | `TRACE` |
| **Data-definedness** | Are inputs/values/boundaries defined enough to pick EP/BVA points? (a field with no type/range/format) | `DATA` |

## Completeness checklist — what "MISSING" means (the reference model)
"Completeness" is not gut feel. A testable feature spec must define the elements below;
an element that **applies** to the feature but the spec is silent on → a `MISSING`
finding, mapped to the charter cell it would fill. This reuses the **same category
catalog** the feature-writer/reviewer use (`_shared/test-design-techniques.md §4`), so
what you demand here is exactly what test design will need.

### A. Catalog coverage (behaviour)
For each catalog group that **applies** (access · crud.create/read/update/delete · form ·
filter/search · list · file · network · action · i18n · navigation), the spec must state
**both the happy and the unhappy** path. A group that applies but has no unhappy path →
`MISSING`. A group that clearly doesn't apply is not a gap (charter §6 notes it N/A + reason).

### B. Per-element definedness
- **Mission (§1):** business outcome **+** actor served **+** trigger/when. Missing any → MISSING.
- **Actors (§2):** who is allowed **and** who is denied (`access`).
- **Business rule (§4):** every rule states ALL branches — `if X → A` with no `else` → MISSING.
- **Field/data (§4):** each input has type · range · format · required/optional · default.
- **State (§5):** each state lists its legal transitions + triggers.
- **Boundary:** the exact threshold ("> 3 days" must say whether 3 is included).
- **Error/edge (§6):** each invalid input / denied permission / system failure has a stated observable result.

### C. Storybook preview and interface contract
- Each screen has Storybook stories for its applicable empty, loading, error, disabled,
  populated and success states. Record source story file, stable story IDs and screen mapping.
- Missing required preview coverage is a `MISSING` finding with the specific unreviewable
  state and test impact. A static image alone cannot demonstrate interactions or state changes.
- Screen §13 defines the selectors consumed by stories and Page Objects. Missing selector
  contracts are reported to the screen owner; test writers do not invent their own contract.
- List frontend API operations and their approved request/response contracts. A business AC can
  be designed before a technical contract is completed only if its outcome is already grounded;
  unresolved operation shapes remain a step-implementation prerequisite.

### D. Observability belongs to Testability, not here
An outcome with no observable form (UI/API/DATA/NOTIF) is `UNTESTABLE`, not MISSING —
file it under Testability.

## Method
1. **Extract testable claims** from the sources regardless of layout: actor · action ·
   pre/postconditions · business rules · data & validation · states/transitions ·
   error/edge · acceptance criteria. These populate the charter cells.
2. **Run each claim through the 6 dimensions + the Completeness checklist above.** A claim
   that passes fills its charter cell cleanly; one that fails leaves the cell blank/partial
   + emits a finding. Also walk the checklist top-down independent of the claims (catalog
   groups, Storybook states, per-element rules) so an element the spec never mentions at all is still
   caught — absence is the commonest, easiest-to-miss gap.
3. **Prefer the sharpest lens.** If a rule is both vague and untestable, file it under the
   dimension that most blocks test design (usually Testability > Completeness > the rest).
4. **Cross-source consistency:** when two linked specs (or the issue vs a linked doc) say
   different things, that is `CONTRADICTORY` — quote **both** and ask which is authoritative.
   Include the existing project SRS even when the ticket did not link it. Use the cases in
   [read-sources](read-sources.md): agreement, conflict, new requirement or absent SRS.
5. **Risk cross-check:** apply [risk mapping](risk-map.md). Consult the business review's
   [dimensions](../bdd-ba/srs-review.md) for source/decision conflicts, without claiming a
   full requirements review when only this feature was examined.

## Quality bar (from `_shared/no-fake-finding.md`)
- Every finding **quotes** the exact location and names **one concrete test-impact**.
- Missing info → a `QD-*` question for the responsible owner, never an invented rule you then flag.
- Blocking (Level A) only when test design truly cannot proceed. Don't inflate a nit.

## Severity → blocking level (used by the shared report)
- **A — blocking** 🔴: no oracle derivable / a contradiction / an unenumerable case →
  `bdd-feature-writer` cannot write the scenario. (types UNTESTABLE, CONTRADICTORY, and
  MISSING/AMBIGUOUS/DATA when they remove the oracle.)
- **B — clarify** 🟠: grounded ACs can be written but another value/branch needs confirmation.
  Keep that undecided behavior in the report; no pending-oracle exemption permits guessed tests.
- **C — minor** 🟡: wording / traceability nit; does not block a scenario.
