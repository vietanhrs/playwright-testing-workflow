# Contributing

Start with [AGENTS.md](AGENTS.md) and the [workflow](.prompts/tasks/feature-workflow/README.md).
Keep the first input as Gherkin and maintain the same stages in diagrams, tables, agents,
skills, templates, and runnable commands.

Update the [migration inventory](docs/MIGRATION-INVENTORY.json) for added or retired files.
Keep generic English examples and local references; do not import private names, hosts, data,
credentials, or unrelated application-delivery tooling.

Run `npm run check`, `npm run test:unit`, and browser tests affected by the change. Changes to
reporters or gates need negative cases for missing, stale, skipped, retried, and malformed
results as applicable. State tests actually run and remaining limitations in the pull request.

Agent review is not business approval or test execution. Report evidence separately and
preserve strict failures. See [evidence handling](SECURITY.md).
