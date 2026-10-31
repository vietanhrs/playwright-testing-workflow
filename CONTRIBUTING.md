# Contributing

Keep workflow guidance portable and English-only. Change the source spec before changing an
expected test result. Explain which requirement a change affects and how it was validated.

Run `npm run check`, `npm run test:unit`, and `npm test` before submitting a change.
Include new reference files in the documentation index and migration inventory. Build and check
Storybook when preview code changes. Do not hand-edit generated `STEP-VOCABULARY.md`, `tc-map.md`,
or coverage pages; regenerate them. Review both successful and failing
paths when changing the harness. Keep package versions pinned and commit the lockfile.

Use [the pull request template](.github/pull_request_template.md). Do not include execution
artifacts containing application data in public commits.
