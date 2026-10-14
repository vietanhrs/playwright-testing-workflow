# STEP-VOCABULARY

> GENERATED — do not edit by hand. Run `npm run gen:vocab` to regenerate from
> `src/steps/**/*.ts`. Feature authors: **only** the steps listed here exist; if a
> scenario needs a step that isn't here, it is BACKLOG — the `bdd-step-writer`
> implements it (write-step lifecycle) before the feature can run.

**4 steps** across **1 file(s)**.

### src/steps/example/request.steps.ts

| Kw | Step pattern | Params |
|----|--------------|--------|
| When | `I submit a request titled {string}` | {string} |
| Then | `the request confirmation includes {string}` | {string} |
| Given | `the request form is open` | — |
| Then | `the title is required and no request is confirmed` | — |
