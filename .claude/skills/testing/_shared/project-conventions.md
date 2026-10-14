# Project conventions (method layer — portable)

This agent + skill set is **project-agnostic**: the same five agents serve every
product in the repo. Wherever a method doc writes a placeholder, resolve it from
the repo you are actually in — never hard-code a product name into these docs.

## Placeholders used across the method docs

| Placeholder | Means | Resolve it from |
|---|---|---|
| `<project>` | the product under test — one folder under `docs/`, `tests/e2e/features/`, `tests/e2e/src/steps/` and `tests/e2e/src/pages/` | the request; `ls docs/` and `ls tests/e2e/features/` |
| `<MODULE>` | short uppercase code inside a project (`AUTH`, `HR`, …) used in `@TC-<MODULE>-<NNN>` and `AC-<MODULE>-<NN>` | existing TC ids in that project's features |
| `<area>` | kebab folder inside a project's features (`auth`, `appeals`, …) | the feature under test |
| `<feature_name>` / `<flow_name>` | kebab name of the feature or journey | the charter title |

Resolve `<project>` **once, at the start**, and use the same value for the oracle
docs, the charter path, the feature-file path, and the step/page-file paths — they
must all agree.

## Code layout — one subfolder per project

`features/`, `src/steps/` and `src/pages/` are all namespaced by `<project>`, so a
product's whole test stack lives under matching folders (this mirrors the multi-product
home the suite is; never drop a step/POM at the `src/steps/` or `src/pages/` root):

```
tests/e2e/
  features/<project>/<area>/<feature_name>.test.feature
  src/steps/<project>/<area>.steps.ts        # e.g. src/steps/example/request.steps.ts
  src/pages/<project>/<Feature>Page.ts        # e.g. src/pages/example/RequestPage.ts
  src/steps/_shared/                          # cross-project only (hooks, monkey)
  src/pages/_base/BasePage.ts                 # the shared base every POM extends
```

Depth matters for imports: a step at `src/steps/<project>/…` reaches the fixtures as
`../../fixtures/test.js`, support as `../../support/…`, and POMs as `../../pages/<project>/…`;
a POM at `src/pages/<project>/…` extends `../_base/BasePage.js` and reaches support as
`../../support/…`. Copy the relative depth from an existing file in the same folder rather
than guessing.

## Scope and runtime

Run from `tests/e2e/` or use root forwarding scripts. `PROJECT` selects a feature folder;
`BASE_URL` selects an external application when `TEST_TARGET=app`. The default example is local.
`@e2e`, `@monkey`, and `@not-implemented` are excluded unless their respective
`INCLUDE_E2E`, `INCLUDE_MONKEY`, and `INCLUDE_NOT_IMPLEMENTED` flags equal `1`.
Read [the harness](../../../../tests/e2e/README.md) for commands.

## Source record — per-scenario requirement + screen trace (`# trace:`)

The traceability map joins four columns: **requirement id ↔ `@TC-<MODULE>-<NNN>` ↔
screen-spec path ↔ `.feature` file**. Two of them (TC id, feature path) are derivable
by walking the feature tree — `scripts/validate-tcid.ts` already does exactly that.
The other two are not derivable from anything in `tests/e2e/`, so every scenario
carries them explicitly in a **`# trace:` comment**.

**A comment, not a tag — settled, do not "improve" it.** Gherkin tags are functionally
load-bearing here: the whole red/green gate selects scenarios through Playwright
`--grep` / `grepInvert` (see the opt-in tag table above). Metadata living in the tag
namespace can silently change *what a run collects*. `# trace:` is inert to the runner
and read only by the map generator and its validator. It is also distinct from the two
existing comment keys and must not be merged into either: file-level `# source:` lists
every doc consulted; per-scenario `# oracle:` quotes the rule a `Then` asserts.

### Syntax

One line per traced requirement, in the scenario's comment block beside `# ac:` /
`# oracle:` (above the tags):

```
# trace: req=<kind>:<slug>#<id> screen=<path>[,<path>…]
```

Both fields are mandatory, in this order, single-space separated, no spaces inside a field.

### `req=` — one id grammar spanning both Gate 0 paths

A bare `UC-01` is only unique inside the one file that defines it, and Path A documents
have no `UC-` ids at all — so the canonical id is `<kind>:<slug>#<id>`:

| `<kind>` | Gate 0 path | `<slug>` is | `<id>` is | resolves to |
|---|---|---|---|---|
| `bs`, `bp` | Path A (business solution / business process) | the doc's filename stem | the document's own subsection number (`5.1`, `4.2.3`) | `docs/<project>/features/<kind>/<slug>.md` |
| `brd`, `srs` | Path B (BABOK) | the **epic id** | the document's own use-case id (`UC-07`) | `docs/<project>/epics/<slug>/**/<KIND>.md` |

Path A docs are feature-scoped (one file per feature area), so the filename stem
identifies them; Path B docs are epic-scoped (one BRD + one SRS per epic), so the epic
id does. In both cases `<slug>` + `<kind>` must resolve to **exactly one** file.

`<project>` is **not** part of the id — it is taken from the feature file's own
`features/<project>/…` segment, so ids are unique within a project the same way
`@TC-<MODULE>-<NNN>` is. Never write a product name into the id.

### `screen=` — repo-relative path(s)

`docs/<project>/screens/<screen-slug>.md`, optional `#<anchor>` for a section inside it,
comma-separated (no spaces) when a scenario spans several screens. A path rather than a
`kind:slug#id` id because screen specs carry **no native id namespace** of their own —
the path *is* the identity, and it is the column the map prints. (`docs/<project>/screens/`
may still be empty for a project whose Gate 1 hasn't produced screen specs yet; that does
not change the form.)

`screen=none` is the **only** permitted absence marker, and only on a scenario **not**
tagged `@ui` (an API/`@fn`-only scenario). A `@ui` scenario with `screen=none` is a failure.

### Cardinality — one line per requirement, screens multi-valued

A scenario tracing N requirements carries **N `# trace:` lines**, each becoming exactly
one map row keyed `(requirement id, TC id)`; several screens stay a **multi-valued cell**
inside that row.

*Why:* the question the Check phase diffs is "which requirement has no green TC", so
`(req, TC)` must be the row key — one coverage change moves one line in the diff — while
screens are attributes of that row, not gate keys, and a full req × screen cross-product
would inflate rows for nothing.

### Fail-closed

Same rule `validate-tcid` already enforces — **exit 1, never a partial row or a blank
cell**. Any of these is a hard failure for the generator/validator, naming the offending
`file:line` and TC id:

- a scenario with no `# trace:` line, or a malformed one (bad field order, unknown `<kind>`, unparseable id);
- `<kind>`+`<slug>` resolving to zero or more than one document;
- `<id>` not found in the resolved document (no matching subsection heading / no such `UC-NN`);
- a `screen=` path that does not exist in the repo (or an `#anchor` absent from it);
- `screen=none` on a scenario tagged `@ui`.

Trace syntax (the AST-based validator also resolves every document and heading):

```
/^\s*#\s*trace:\s+req=(srs|brd|bp|bs):([a-z0-9][a-z0-9.\-]*)#([A-Za-z0-9][A-Za-z0-9.\-]*)\s+screen=(none|[^\s,]+(?:,[^\s,]+)*)\s*$/
```

### Worked examples — both Gate 0 paths, one rule

Path A — a Basic BP subsection of a business-process doc (`§5.1` of the `checkins` BP):

```gherkin
  # ac: AC-CHECKIN-03
  # oracle: docs/<project>/features/bp/checkins.md#51 ("<verbatim rule from that §>")
  # trace: req=bp:checkins#5.1 screen=docs/<project>/screens/checkin-submit.md
  @TC-CHECKIN-014 @ui
  Scenario: …
```

Path B — a use case from an epic's SRS (`UC-07` in that epic's `SRS.md`), spanning two screens:

```gherkin
  # ac: AC-APPROVAL-02
  # oracle: docs/<project>/epics/<epic>/51-radd/outputs/SRS.md#uc-07 ("<verbatim rule from that §>")
  # trace: req=srs:<epic>#UC-07 screen=docs/<project>/screens/approvals-inbox.md,docs/<project>/screens/approval-detail.md
  @TC-APPROVAL-021 @ui
  Scenario: …
```

A scenario covering two requirements repeats the line (→ two map rows, one TC):

```gherkin
  # trace: req=srs:<epic>#UC-07 screen=docs/<project>/screens/approvals-inbox.md
  # trace: req=srs:<epic>#UC-08 screen=docs/<project>/screens/approvals-inbox.md
```

Both `req=bp:checkins#5.1` and `req=srs:<epic>#UC-07` match the single parse rule above —
that is the point of the `<kind>:<slug>#<id>` form: a section-numbered Path A ref and a
use-case-numbered Path B ref are the same shape to the generator.

## Rule for editing these docs

A method doc (`.claude/skills/testing/**`, `.claude/agents/bdd-*.md`) must stay
free of product names, hostnames, real e-mail domains and absolute machine paths.
Use a placeholder above, or point at the config file that holds the real value.
