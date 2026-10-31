# Formulas — {Epic name}

Define the calculations used in the business processes.
Each formula must have a unique code (F-01, F-02, …) — AI will reference these codes in Business Rules using `→ F-XX` notation.

| Code | Name | Formula | Input Variables | Output | Description / When to Use |
|------|------|---------|----------------|--------|--------------------------|


---

> **How to fill this table:**
> - Add one row per formula. Use sequential codes F-01, F-02, …
> - `Formula` column: write the mathematical expression (e.g. `Y = A × B / C`)
> - `Input Variables`: list each variable with its unit and source (e.g. `T: temperature °C from survey data`)
> - `Output`: describe the result value and its unit
> - `Description`: explain when this formula is applied in the process
>
> During analysis:
> - Annotate Business Rules that use a formula with `→ F-XX`
> - Flag any formula defined here but not referenced in any Business Rule in `docs/{project}/quality/srs-review/srs-review.md`
