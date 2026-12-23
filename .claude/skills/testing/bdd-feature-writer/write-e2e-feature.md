# Normalize journey scenarios

For supplied multi-screen, multi-actor or cross-service journeys, preserve the stated goal, handoffs, state transitions and outcome. Use unique concrete TC IDs, `@e2e` and one `@fn` or `@ui`; place files under `tests/e2e/features/{project}/e2e/`.

Record session/account switches, required seeded state, live or mocked integration boundaries and cleanup. Actor switches must not reuse a privileged session accidentally. A saved-state assertion should use an authorized read-back or later visible state when the supplied journey requires persistence.

Reuse established vocabulary and Page Objects. Additional state transitions or failure branches are proposals until their outcomes are confirmed. Do not cite every requirement on a visited screen as covered by the journey.

Select the correct project and enable the journey layer explicitly. Serial execution is a conservative default until fixture/data isolation is demonstrated. The bundled one-screen correction journey demonstrates orchestration, not coverage of an adopted application's multi-screen flow.
