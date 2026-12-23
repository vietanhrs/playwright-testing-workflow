# Agent instructions

This repository starts with existing Gherkin scenarios and ends with verified Playwright
execution evidence. The existing feature-writer also supports [first-input authoring](docs/GHERKIN-AUTHORING.md)
from supplied behavior before those stages. Read [README.md](README.md), [the workflow](.prompts/tasks/feature-workflow/README.md),
and [project conventions](.claude/skills/testing/_shared/project-conventions.md).

- Keep reusable instructions and examples generic and English. Preserve the adopting project's domain terminology in its own artifacts.
- Gherkin Given/When/Then and Examples define the requested behavior. Do not weaken them to match the application. Resolve ambiguous outcomes through the scenario owner.
- BRD/SRS, UX, screen design, Storybook creation, API design, technical design, application implementation and deployment are outside this workflow. Existing contracts and previews may support testing without becoming prerequisite authoring stages.
- Distinguish source scenarios, agent roles, test code, structural coverage, review decisions, and actual execution evidence.
- Keep browser tests under `tests/e2e/`, namespaced by project. Preserve stable TC IDs and account for every selected scenario and Examples row.
- Adopt selector and API contracts where relevant. Declare mocked/live/none boundaries and never imply that a mock validates the live service.
- Review test implementation independently, against the exact scenario/test revision. Changed inputs invalidate stale review and run evidence.
- Preserve failures. Skips, retries, flaky results, missing tests and known-failure labels cannot manufacture a strict PASS. No assertion swallowing or relaxed expected results.
- Use [shared operating rules](.claude/skills/testing/_shared/agent-operating-rules.md), [oracle rules](.claude/skills/testing/_shared/oracle-source.md), and [stop format](.claude/skills/testing/_shared/stop-format.md).
- Environment/data blockers are different from reproduced application defects and unresolved scenario decisions. Keep them separate in reports.
- A test request does not authorize changing the application, posting tracker messages, or deploying. Follow authorization already given in the session.
- Validate with `npm run check`, `npm run test:unit`, and relevant browser runs. Check evidence using the result verifier before publishing a verdict.
- Never commit credentials, sessions, generated browser specs, reports or runtime evidence. Use local relative links and keep the migration inventory current.

[Agent roles](.claude/agents/README.md) and [skills](.claude/skills/README.md) guide an assistant;
they are optional and do not require any particular AI provider.
