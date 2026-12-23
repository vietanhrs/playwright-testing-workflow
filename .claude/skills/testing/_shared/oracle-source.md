# Verify the expected-result source

Classify the source of each asserted outcome. For first-input authoring, compare the draft
with the supplied behavior or acceptance notes. For automation, open the scenario, Examples
row and applicable supplemental contract; do not trust the presence of a citation alone.

| Class | Meaning | Treatment |
|---|---|---|
| `behavior` | The user supplies intended behavior, acceptance notes or an explicit decision | Authoring authority; translate it faithfully into Gherkin and retain the original reference |
| `scenario` | Given/When/Then and Examples state the supplied or faithfully authored outcome | Automation oracle; preserve intent through normalization and implementation |
| `contract` | An applicable API, selector or other supplied contract states the additional expectation | Check the actual operation/section and applicability to the scenario |
| `requirement` | An optional approved requirement states the additional expectation | Verify the source actually defines that outcome; it is not a mandatory input category |
| `pending` | An unresolved decision or proposed scenario chooses no settled answer | Keep outside executable acceptance claims until resolved; report affected IDs explicitly |
| `as-built` | Code, a response, a screenshot or an old run supplies the expected result | Observation only; do not promote it to an acceptance oracle |
| `none` | No supplied behavior, scenario or valid supplemental source supports the assertion | Missing oracle; return the affected assertion for clarification |

An AI-authored scenario does not independently validate an outcome invented during authoring.
Review new Gherkin against the original behavior notes; clear intent needs no additional blanket
human approval, while unresolved choices remain owner decisions.

A self-citation is optional: the supplied scenario itself is enough when its expected outcome is explicit. Intake records its source revision/content identity. Test code must not redefine its meaning. When `# oracle:` is supplied, compare its exact quote and anchor with the actual source and the Then it supports.

| Severity | Defect | Review outcome |
|---|---|---|
| Critical | Expected value copied from a run; fabricated source/quote; assertion suppressed; false claim that an unexecuted case passed | CHANGES-REQUESTED |
| High | Wrong or unsupported expected value; an open question guessed; contract misread; materially unasserted Then | CHANGES-REQUESTED |
| Medium | Correct expected behavior linked to the wrong source ID; inaccurate coverage link; partial assertion that hides a noncritical branch | Record and assess impact; changes required when verification is compromised |
| Low | Readability or descriptive metadata issue without an assertion consequence | Record separately; do not inflate to a blocker |

Missing upstream requirements are not oracle defects when the supplied scenario is unambiguous. Existing test code and frequency of an observed behavior never independently approve an outcome. Do not create baseline exemptions to avoid adding or clarifying a real expectation.

See [no fake pass](no-fake-pass.md) for known defects and retries, and [no fake finding](no-fake-finding.md) for evidence standards.
