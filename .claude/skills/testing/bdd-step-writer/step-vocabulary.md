# Step vocabulary lifecycle

`tests/e2e/STEP-VOCABULARY.md` is generated from step definitions; never edit it by hand.
Before writing a scenario, search it for a semantically matching step. A missing expression needs
implementation by the step writer before the feature is ready to execute.

From `tests/e2e/`: run `npm run gen:vocab`, `npm run validate:steps`, `npx tsc --noEmit`, and
`npm run gen`. The validator checks duplicate expressions, vocabulary drift, fixed sleeps,
hardcoded URLs, swallowed assertions, and focused/skipped tests using a static scanner.
Binding generation catches undefined or ambiguous expressions. These mechanical checks do not
prove assertion meaning or complete coverage; the reviewer and real browser run provide that evidence.

Reuse shared steps without overwriting different meanings. Add fixture registration with a new
Page Object. Avoid changing framework gates to make a single scenario pass. Root `npm run check`
runs the same mechanical checks in CI.
