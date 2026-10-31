# Repository guidance

Follow [AGENTS.md](AGENTS.md). The six roles in [the agent index](.claude/agents/README.md)
use [the skill entrypoints](.claude/skills/README.md). Read only methods relevant to the stage.

The workflow covers business requirements, UX, screen specifications, Storybook, API contracts,
BDD test design and implementation, coverage review, Playwright execution, and evidence.
Use the [workflow diagram and table](.prompts/tasks/feature-workflow/README.md) together.
SRS and Storybook are reviewed jointly after screen design. The BRD is approved before UX.

All reusable guidance and examples are English. Configure paths and environment details in
[project context](docs/PROJECT.md) and [test binding](docs/ARCHITECTURE.md). External trackers
and AI services are optional. Agent instructions never authorize unrelated external actions.
