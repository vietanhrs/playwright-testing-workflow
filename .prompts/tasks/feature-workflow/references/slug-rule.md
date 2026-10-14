# Slug Rule — Deriving Filesystem-Safe Names

Any human-readable name that becomes a filesystem path segment (a folder or file name under `docs/{project}/`) must first be converted to a kebab-case slug. Never use the raw name — with spaces, mixed case, or punctuation — directly as a path segment.

## Derivation

1. Lowercase the name.
2. Replace spaces and underscores with hyphens.
3. Strip punctuation that isn't part of a word (keep hyphens; drop everything else).
4. Collapse repeated hyphens.

Examples: `"Candidate Pipeline"` → `candidate-pipeline`; `"Org & Payroll v2"` → `org-payroll-v2`.

## Where this applies

- `{epic}` in Step 00 — if the requester gives a descriptive title instead of a ready slug, derive it before scaffolding the epic workspace.
- `<Feature>` in Step 04 — before creating any file or folder under `docs/{project}/features/ux/` named after the feature.
- Any feature-level grouping folder introduced in Step 05 under `docs/{project}/screens/`, `docs/{project}/components/`, or `docs/{project}/tdd/` — **reuse the exact slug** established in Step 04's output path. Do not re-derive it independently; a second derivation risks drifting from the first (e.g. `candidate-pipeline` vs `candidate-pipe-line`) and producing the same feature/slug inconsistency this rule exists to prevent.

## When to ask vs. just derive

- Raw name is already a clean identifier (single word, or already kebab-case) → derive silently.
- Raw name contains spaces, mixed case, or punctuation → state the derived slug back to the requester once before creating any file or folder with it. Do not silently rename something the requester may have intended as an exact literal.
