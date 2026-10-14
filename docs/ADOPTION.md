# Adoption guide

## Existing application

Copy `.claude/`, `.prompts/`, the global guidance, and `tests/e2e/` into the target repository.
Merge package scripts, ignore rules, and CI deliberately rather than overwriting the host project.
Keep one dependency lockfile consistent with the host package manager. The starter uses npm
workspaces; a host can run the test workspace independently with its own lockfile.

Fill project context, architecture, NFRs, readiness commands, and test-data policy. Use a stable
project slug. Existing approved BRD/SRS may enter at Step 04. Create the epic workspace and record
source revisions. Use the templates and catalog to author UX, screens, mockups, and charter.

Add `tests/e2e/features/{project}/`, `src/pages/{project}/`, and `src/steps/{project}/`; register
fixtures. Preserve generic method docs. Use `BASE_URL` and `PROJECT` for app selection:

```bash
BASE_URL=http://127.0.0.1:3000 PROJECT=my-project npm run test:app
```

The command is a POSIX-shell example; on other shells set the same environment variables using
that shell's syntax. Start your application separately; the scaffold starts only its bundled example.
For environment files, configure your host's loader or export values; `.env.example` is documentation.

Replace the example-specific map command in `tests/e2e/package.json` with your project/feature
maps, or invoke the generator for each feature. Update trace references to one canonical epic
BRD/SRS path. Remove the example application/docs/tests together if you no longer need them and
update package scripts and CI accordingly. Keep the generic method files and templates.

## Authentication and data

Add real role fixtures only when needed. Keep accounts, cookies, and storage state out of version
control. A fresh context is the default; adopting saved state requires an explicit unauthenticated
fixture for signed-out tests. Seed/reset synthetic data and decide worker isolation before raising
parallelism. Record environment prerequisites in the charter.

## Mockups

Use static HTML or the application's existing Storybook setup. Map every screen state to a
file/story ID. No new Storybook dependency is required for applications choosing HTML.

## AI assistants

The five agent definitions are optional roles; their skills are local Markdown with relative links.
An assistant can follow them directly. To install skills in another discovery directory, preserve
supporting-file paths or update the links; do not copy a SKILL.md alone. Manual authoring follows
the same document and test contracts. External trackers are optional.

## Gate policy

The starter fails skipped, flaky, expected-failure, and missing selected cases. Review requirement
coverage separately. An organization may define explicit waivers, but cannot call waived defects
passed. Keep evidence private when it contains application data. Human release approval remains
separate from an execution result.
