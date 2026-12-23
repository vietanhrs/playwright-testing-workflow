# Optional usability automation

Use only when supplied scenarios or an explicit request include usability assertions. Do not fail an ordinary functional review because no usability suite exists.

Confirm the relevant functional flow has an acceptable current execution result before interpreting dependent usability failures. Keep usability selection and reporting separate with `@usability`; the default functional run must not accidentally absorb it.

Automatable examples include a specified progress indicator, persistent field labels, recoverable error information, focus behavior and a documented cancel action. The exact expected state, wording or timing must come from the supplied scenario or an applicable contract. General heuristics can suggest questions; they cannot invent timeouts or required UI behavior.

Human satisfaction, aesthetic judgment, interviews and survey scores are not Playwright pass/fail assertions. Report them as separate manual work when requested. Preserve the same identity, oracle, isolation and evidence rules as functional scenarios.
