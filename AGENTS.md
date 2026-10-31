# Agent instructions

This repository is a portable workflow and a working browser-test scaffold.
Read [README.md](README.md), [the workflow](.prompts/tasks/feature-workflow/README.md),
and [project conventions](.claude/skills/testing/_shared/project-conventions.md) before changing its contracts.

- Keep reusable guidance in English and free of customer, employer, individual, internal hostname, and application names. Generic examples and required tool/package names are allowed.
- Resolve project-specific behavior from approved requirements. Do not invent expected results from a live application.
- Distinguish documents, agent roles, generated test code, and execution evidence.
- Keep all browser tests in `tests/e2e/`; namespace features, steps, and Page Objects by project.
- Keep selectors in the screen specification; change the screen contract before renaming an implementation selector.
- Use Storybook for design preview and record story IDs for relevant screen states. Preview checks and application integration runs have separate scopes.
- Follow the design-first chain: approved BRD → UX/screens → SRS and Storybook → joint approval → BDD authoring/review/execution. Reconcile existing approved SRS documents instead of rewriting them without cause.
- Retain API contract design/adoption as a test input. Technical design, application implementation, application-code review, and cross-provider delivery are outside this scaffold.
- Keep one anchored project charter and one shared decision/fix report. Stable requirement, acceptance, condition, and TC IDs link artifacts through the run evidence.
- Label mocked and live API boundaries. A passing mock-backed scenario proves frontend behavior against the stubbed contract only.
- Use local relative links for supporting guidance. Template destinations contain `{project}` and are instantiated during adoption.
- Preserve assertion failures. Never use skips, broad catches, weaker assertions, or retries to manufacture a pass.
- A review or test-run request does not authorize posting to an issue tracker, changing the application, or deploying it.
- Follow existing user authorization. Draft documents remain draft until a responsible reviewer approves them; the bundled example is illustrative, not a production approval.
- Validate changes with `npm run check`, `npm run test:unit`, and relevant browser tests. Build/check Storybook when stories change. Do not commit credentials, sessions, generated browser specs, preview builds, or execution evidence.

Agent role definitions: [agent index](.claude/agents/README.md). Skill entrypoints:
[skill index](.claude/skills/README.md). These are instructions for an AI assistant;
installing packages does not automatically run agents or require any AI provider.
