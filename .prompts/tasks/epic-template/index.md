# Epic manifest — {epic}

One row per gate artifact this epic produces. This is the **file-level join**: any step or
agent working this epic reads this table to find what exists, its gate, its owner, and
whether it is safe to build on (only `approved` is). The issue tracker issue for this epic is the
**human/tracking join** — it should link to this file, not duplicate it.

## Rows

| Artifact | Gate | Owner | Status | Approval date |
|---|---|---|---|---|

<!-- Path A (business research → business solution → business process) rows —
     delete this block if this epic runs Path B.
| `docs/{project}/epics/{epic}/00-business-research/outputs/business-research.md` | Gate 0 (BR) | PO/BA | todo | |
| `docs/{project}/epics/{epic}/01-business-solution/outputs/business-solution.md` | Gate 0 (BS) | PO/BA | todo | |
| `docs/{project}/epics/{epic}/02-business-processes/outputs/business-process.md` | Gate 0 (BP) | PO/BA | todo | |
-->

<!-- Path B (strategy analysis → requirements analysis & design definition) rows —
     delete this block if this epic runs Path A.
| `docs/{project}/epics/{epic}/50-strategy-analysis/outputs/strategy-analysis.md` | Gate 0 (SA) | PO/BA | todo | |
| `docs/{project}/epics/{epic}/51-radd/outputs/BRD.md` | Gate 0 (BRD) | PO/BA | todo | |
| `docs/{project}/epics/{epic}/51-radd/outputs/SRS.md` | Gate 0 (SRS) | PO/BA | todo | |
-->

## Row rules (checked by `scripts/validate-epic-manifest.py`)

- One row per artifact **file** (never a directory or glob) — the path must resolve to one file.
- `Artifact` is always a repo-relative path.
- `Status` is one of `todo` / `draft` / `approved` / `superseded`. No other value.
- `Approval date` (ISO `YYYY-MM-DD`) is present **iff** `Status` is `approved` or `superseded`,
  and absent otherwise.
- An `approved` or `superseded` row's `Artifact` path **must exist** — a `todo`/`draft` row's
  path does not have to exist yet (it names where the artifact will land).
- No two rows in one manifest may name the same `Artifact` path.

## How to use this manifest

Whichever gate step produces or approves an artifact **flips that artifact's own row** on
completion (fill in the real path if it was a placeholder, set `Status`, stamp `Approval date`
when it becomes `approved`).

Gate 1/2/3 artifacts (UX spec, screens, `spec-review/`, `apis/openapi.yaml`, `tdd/{module}.md`,
`plan/<epic>/...` impl seed) are **not** pre-listed above — they are per-feature-slug/module and
not known at epic-creation time. **Add a new row** for each as its step completes, copying the
row format above; the validator has no fixed row count, so new rows are always welcome.
