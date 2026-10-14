# Test design techniques (method layer — portable)

> Based on ISTQB CTFL v4.0.1 §4 plus a UI test-case-design category catalog,
> **adapted to BDD/Gherkin**. Purpose: derive a **small
> but sufficient** set of scenarios *systematically* so we don't miss test cases.
> The feature-writer applies this; the reviewer checks coverage against it.

Testing is never exhaustive (ISTQB principle #2) — so we cover **on purpose**,
using named techniques with measurable coverage criteria, not by gut feel.

---

## 0. Workflow (per feature)

1. For each testable **aspect** of the feature, pick the technique(s) below.
2. Turn each technique's *coverage items* into scenarios (or `Examples` rows).
3. Categorize every scenario Positive / Negative / Edge / Implicit (§3).
4. Walk the **category catalog** (§4) — each applicable group needs ≥1 happy + ≥1 unhappy.
5. Walk the **implicit checklist** (§5) — add ≥3 that apply.
6. Record coverage + deliberate skips in a `# coverage:` comment block in the
   `.feature` (§6) so the reviewer can verify nothing was silently dropped.

---

## 1. Technique → when to use → how it maps to Gherkin

| Aspect under test | Technique | Coverage criterion | Gherkin shape |
|---|---|---|---|
| Input field with constraints (length/format/range) | **Equivalence Partitioning (EP)** + **Boundary Value Analysis (BVA)** | EP: every partition (valid + invalid) ≥1. BVA: each boundary + neighbor(s) | `Scenario Outline` + `Examples` — one row per partition/boundary |
| Logic with several conditions (A and B → outcome) | **Decision Table** | every feasible condition combination | `Scenario Outline`; `Examples` columns = conditions + expected outcome |
| Object/flow with states (enabled/disabled, draft→submitted→approved) | **State Transition** | all states → valid transitions (0-switch) → all transitions incl. invalid (critical) | one `Scenario` per transition; `Given` = start state, `When` = event, `Then` = end state |
| A business flow through the feature | **Use Case** (main + alternative + exception) | main path + each alternative + each exception | one `Scenario` per path (happy / alt / error) |

### EP — equivalence partitioning
- Split each input into **valid** (system must process) and **invalid** (rejected/ignored) partitions. Partitions must **not overlap** and **not be empty**.
- One representative value per partition. Multi-input: **Each Choice** (every partition of every field used ≥1).
- Test invalids **in isolation** — one invalid per scenario — to avoid *defect masking* (one error hiding another).

### BVA — boundary value analysis
- Only for **ordered** partitions. Test the boundary and its neighbour(s).
- **2-value**: boundary + adjacent. **3-value** (boundary + both neighbours) for *critical* fields — catches `if (x == N)` bugs 2-value misses.
- Example for "name ≤ 50 chars": `49` (in), `50` (boundary, in), `51` (just over, out).

### Decision table
- List conditions, enumerate feasible combinations, one column = one rule → one scenario/Examples row. Collapse infeasible combinations (note why).
- Classic uses: `role × resource → allow/deny`, `required-filled × format-valid → submit enabled`.

### State transition
- Model states + events. Cover all valid transitions first (0-switch). For critical flows (auth, approval, lifecycle) add **invalid** transitions (event not allowed in that state → rejected). One invalid transition per scenario (defect masking again).

---

## 2. EP/BVA/decision-table in a Scenario Outline (example)

```gherkin
@fn @auth
Feature: Login form validation

  @TC-LOGIN-010
  Scenario Outline: Email field validation — "<partition>" [<tcid>]
    Given I am on the login page
    When I submit the login form with email "<email>"
    Then I see the result "<result>"

    Examples:
      | tcid           | partition          | email                | result                    |
      | TC-LOGIN-010a  | valid              | user@example.com     | accepted                  |
      | TC-LOGIN-010b  | invalid-no-at      | user.example.com     | error: invalid email      |
      | TC-LOGIN-010c  | invalid-empty      |                      | error: email required     |
      | TC-LOGIN-010d  | boundary-max-local | <64-char local>@e.co | accepted                  |
      | TC-LOGIN-010e  | over-max           | <65-char local>@e.co | error: too long           |
```

- Each row = one partition/boundary = one report scenario (see `gherkin-style.md`).
- Keep the outcome oracle exact (`error: email required`), never loosened.

---

## 3. Categorize every scenario (drives priority)

| Category | Meaning | Priority |
|---|---|---|
| **Positive** | happy path, core function works | HIGH |
| **Negative** | invalid input / error handling | HIGH |
| **Edge** | boundary, empty, max, first/last | MEDIUM |
| **Implicit** | rate-limit, concurrency, session, a11y, special chars, network, races | MEDIUM–LOW |

Rule of thumb: a feature with only Positive scenarios is under-tested. Aim for
Positive **and** Negative on every core action, Edge on every constrained input.

---

## 4. Category catalog — walk this so groups aren't missed

For each group that applies to the feature, write **≥1 happy + ≥1 unhappy**.
Mark inapplicable groups as skipped with a reason (§6).

| Group | Happy | Unhappy |
|---|---|---|
| **access** (auth/RBAC) | authorized user reaches the page | unauthenticated → redirect/403; wrong role → hidden/403 |
| **navigation** | menu / deep-link reaches the right URL | — |
| **crud.create** | valid form → saved | empty/invalid → validation error |
| **crud.read** | list/detail renders data | empty state (no data) |
| **crud.update** | edit → saved | stale/conflict (409) |
| **crud.delete** | confirm → removed | cancel → unchanged |
| **form** | — | required empty; boundary; bad format; special char / unicode / XSS payload |
| **filter/search** | keyword matches → filtered | no match → empty state; reset clears |
| **list** | pagination / sort / page-size | page beyond range |
| **file** | valid file → preview/save | over-size / wrong mime |
| **network** | loading spinner appears then clears | 4xx/5xx → error toast |
| **action (destructive)** | confirm → executes | cancel → no-op |
| **i18n** | switch locale → text updates | — |

---

## 5. Implicit scenarios checklist (easiest to miss — include ≥3 that apply)

```
Rate limit:      6 failed logins in 5 min → account lockout 15 min
Concurrency:     two users edit the same record → second gets 409 conflict
Session timeout: idle 30 min → auto-logout, redirect to /login
Accessibility:   tab order correct; Enter submits; focus visible
Special chars:   name "O'Brien-Smith @#$%" → saved (escaped correctly)
Network slow:    API > 10s → spinner visible, UI not frozen
State race:      triple-click Submit → exactly one request (debounce)
Empty state:     first load, empty DB → "No data" placeholder, no crash
Browser back:    after success, browser-back → no re-submit
Deep link:       direct URL to a gated page while logged out → redirect
```

---

## 6. Record coverage in the `.feature` (so nothing is silently dropped)

Put a comment block at the top of the feature:

```gherkin
# source: docs/<project>/features/bs/login.md §2, features/bp/screen-flow.md
# coverage:
#   techniques: EP+BVA (email, password), decision-table (role×page), use-case (login flow)
#   categories: Positive, Negative, Edge, Implicit(rate-limit, session, a11y)
#   catalog-covered: access, form, network
#   catalog-skipped:
#     - crud.*        — login screen has no CRUD
#     - file          — no upload on this screen
#     - i18n          — single-locale for now (🔎-PENDING: confirm)
@ui @auth
Feature: ...
```

The `# source:` line cites the SUT doc(s) the oracle came from — see
[`doc-sources.md`](doc-sources.md).

The reviewer (`bdd-reviewer`) cross-checks this block: a catalog group that is
neither covered nor skipped-with-reason is a **coverage gap finding**.

---

## 7. Guardrails (ISTQB principles)

- Exhaustive testing is impossible → cover by technique + risk, not by brute force.
- Defects cluster → put more (and more rigorous, e.g. 3-value BVA, all-transitions) scenarios on high-risk/critical flows.
- Testing shows presence, not absence → scenarios exist to *find* defects; a green run is not proof of correctness.
- Validation ≠ verification → also ask "is this what the user needs?", not only "does it match the spec?".

See also: [`gherkin-style.md`](gherkin-style.md), [`ui-fn-classification.md`](ui-fn-classification.md), [`no-fake-pass.md`](no-fake-pass.md).
