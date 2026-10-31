# STEP-VOCABULARY

> GENERATED — do not edit by hand. Run `npm run gen:vocab` to regenerate from
> `src/steps/**/*.ts`. Feature authors: **only** the steps listed here exist; if a
> scenario needs a step that isn't here, it is BACKLOG — the `bdd-step-writer`
> implements it (write-step lifecycle) before the feature can run.

**12 steps** across **1 file(s)**.

### src/steps/example/request.steps.ts

| Kw | Step pattern | Params |
|----|--------------|--------|
| When | `I enter a title of {int} repeated {string} characters` | {int}, {string} |
| When | `I submit a request titled {string}` | {string} |
| When | `I submit the entered title` | — |
| Then | `no request has been sent to the service` | — |
| Given | `the next submission receives a contract-defined service-unavailable response` | — |
| Then | `the request confirmation includes {string}` | {string} |
| Given | `the request form is open` | — |
| Then | `the saved request uses a title of {int} repeated {string} characters` | {int}, {string} |
| Then | `the service has saved the request titled {string}` | {string} |
| Then | `the submission can be retried with the title {string}` | {string} |
| Then | `the title contains exactly {int} characters` | {int} |
| Then | `the title is required and no request is confirmed` | — |
