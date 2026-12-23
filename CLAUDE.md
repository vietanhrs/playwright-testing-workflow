# Repository guidance

Follow [AGENTS.md](AGENTS.md). The five [agent roles](.claude/agents/README.md) use the
[testing skills](.claude/skills/README.md). The first input is existing Gherkin, not a request
to create business or design documentation.

Follow the matching stages in the [workflow diagram and table](.prompts/tasks/feature-workflow/README.md):
intake, scenario validation, step implementation, mapping, independent review, execution,
and verified results. Read only references relevant to the stage.

Use [project context](docs/PROJECT.md) and [test binding](docs/ARCHITECTURE.md) for target-specific
paths, environment, and contract references. [Verification mechanics](docs/VERIFICATION.md)
distinguishes executable checks from reviewer responsibilities. Trackers and AI services are optional.
