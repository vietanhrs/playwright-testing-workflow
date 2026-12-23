# Stable project and feature slugs

Use lowercase kebab-case for new filesystem path segments: lowercase the name, replace spaces
and underscores with hyphens, remove punctuation and collapse repeated hyphens. Examples:
`Account Settings` → `account-settings`; `Request & Approval` → `request-approval`.

Resolve the project identity from context. Establish the feature slug once, then reuse it in
feature sections of the charter/risk map, coverage maps and test feature grouping. Paths
follow [the path guide](path-rule.md). Selector groups may serve several scenarios; record the mapping instead of renaming them.

Preserve established filenames, anchors and TC IDs. For new names, state a derived slug
when it clarifies the mapping; ordinary slug derivation does not require a new approval.
Do not silently rename an explicitly supplied existing path.
