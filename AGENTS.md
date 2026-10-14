# Agent instructions

This repository is a portable workflow and a working browser-test scaffold.
Read [README.md](README.md), [the workflow](.prompts/tasks/feature-workflow/README.md),
and [project conventions](.claude/skills/testing/_shared/project-conventions.md) before changing its contracts.

- Keep reusable guidance in English and free of customer, employer, individual, internal hostname, and application names. Generic examples and required tool/package names are allowed.
- Resolve project-specific behavior from approved requirements. Do not invent expected results from a live application.
- Distinguish documents, agent roles, generated test code, and execution evidence.
- Keep all browser tests in `tests/e2e/`; namespace features, steps, and Page Objects by project.
- Keep selectors in the screen specification; change the screen contract before renaming an implementation selector.
- Use local relative links for supporting guidance. Template destinations contain `{project}` and are instantiated during adoption.
- Preserve assertion failures. Never use skips, broad catches, weaker assertions, or retries to manufacture a pass.
- A review or test-run request does not authorize posting to an issue tracker, changing the application, or deploying it.
- Follow existing user authorization. Draft documents remain draft until a responsible reviewer approves them; the bundled example is illustrative, not a production approval.
- Validate changes with `npm run check`, `npm run test:unit`, and relevant browser tests. Do not commit credentials, sessions, generated browser specs, or execution evidence.

Agent role definitions: [agent index](.claude/agents/README.md). Skill entrypoints:
[skill index](.claude/skills/README.md). These are instructions for an AI assistant;
installing packages does not automatically run agents or require any AI provider.
