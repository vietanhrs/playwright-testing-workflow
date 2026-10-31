# Project paths and source identity

Resolve one non-empty `{project}` slug for docs, features, steps and Page Objects. Use the
existing project identity rather than guessing from a feature title. New feature/screen slugs
follow [the slug rule](slug-rule.md); preserve existing IDs and linked filenames.

| Artifact | Canonical path relative to the repository |
|---|---|
| BRD | `docs/{project}/features/brd/BRD.md` |
| SRS | `docs/{project}/features/srs/SRS.md` |
| UX | `docs/{project}/features/design/ux/{feature-slug}.md` |
| Screens and sitemap | `docs/{project}/features/design/screens/{screen}.md`, `_index.md` |
| Components and design rules | `docs/{project}/features/design/components/` |
| Storybook preview map | `docs/{project}/features/design/storybook.md` |
| API notes and REST contract | `docs/{project}/contracts/api-contract.md`, `openapi.yaml` |
| Charter and risk map | `docs/{project}/quality/spec-review/charter.md`, `risk-map.md` — feature sections |
| Shared business/spec decisions | `docs/{project}/quality/srs-review/srs-review.md` |
| Generated requirement-to-test map | `docs/{project}/quality/spec-review/{feature-slug}/tc-map.md` |
| Epic status manifest | `docs/{project}/epics/{epic}/index.md` |
| Gherkin | `tests/e2e/features/{project}/` |
| Steps and Page Objects | `tests/e2e/src/steps/{project}/`, `tests/e2e/src/pages/{project}/` |

Stories live in the host project's actual story source directory; the preview map records it.
The included example uses `examples/storybook/`. Report locations follow the harness guide;
execution evidence is generated and untracked.

When adopting an existing project, document any supported alternate source path once in project
context and use it consistently. Link canonical artifacts from the epic; never copy a second
requirement file into an epic output folder. Keep source revisions and approval dates explicit.
All reusable instructions/templates and example content are English and generic.
