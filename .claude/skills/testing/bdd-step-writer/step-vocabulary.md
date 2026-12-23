# Step vocabulary and binding checks

`tests/e2e/STEP-VOCABULARY.md` is generated from step definitions. Search it before introducing a new expression, but verify the implementation's meaning rather than matching words alone.

From `tests/e2e/`:

```bash
npm run gen:vocab
npm run validate:steps
npx tsc --noEmit
npm run gen
```

The static scanner detects duplicate expressions, vocabulary drift and known unsafe patterns such as fixed sleeps, hardcoded URLs, focused/skipped tests and swallowed assertions. Binding generation checks undefined or ambiguous expressions. Inspect the current scripts for exact supported checks; scanners do not prove every Then asserts the correct outcome.

Generated binding/coverage output must match the reviewed features and implementation. Reviewer runs that would rewrite tracked generated documents use a scratch checkout/output or a nonwriting check; they do not silently repair the reviewed tree.

Register fixtures for new Page Objects, preserve unrelated shared expressions and make new binding gaps visible. Run the [mapping step](../../../../.prompts/tasks/feature-workflow/step-04-validation-and-mapping.md) before handing off to review.
