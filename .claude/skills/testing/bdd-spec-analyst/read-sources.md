# Read supplied scenarios and supporting context

Start with the requested `.feature` files or pasted Gherkin, project slug and intended test target. Read existing test configuration and relevant [source context](../_shared/doc-sources.md). Preserve original paths/IDs and record the revision or source identity used for intake.

List concrete scenarios, including each Examples row, with Given state, When action and Then outcome. Separate supplied expected behavior from inferred details. Inspect linked API/selector contracts only when needed for the selected tests. Existing BRD/SRS/design files may clarify a conflict but their absence is not a prerequisite failure.

Application inspection can locate routes, accessible names, fixtures and supported integration paths. Do not derive expected text, permissions, calculations or response statuses from the application. An observed mismatch is evidence to investigate, not an automatic instruction to rewrite the scenario.

If sources disagree, quote both and identify affected IDs. Ask the narrow decision needed to implement the test; continue independent scenarios where possible. Inaccessible optional context is not automatically blocking. Inaccessible source material needed to determine an expected result is a specific blocked assertion.
