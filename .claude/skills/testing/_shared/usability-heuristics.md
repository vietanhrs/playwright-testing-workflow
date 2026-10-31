# Optional usability phase

Run this phase only when requested, after the feature's functional suite passes the strict runner
gate. Use the same approved requirements and ready charter. Keep usability scenarios in
`tests/e2e/features/{project}/usability/`, tagged `@usability @ui` with unique TC IDs, and select/report
them separately using the [harness](../../../../tests/e2e/README.md). Functional PASS does not imply
usability PASS; usability findings are not silently added to functional coverage.

| Heuristic | Observable example | Required source |
|---|---|---|
| Status visibility | Pending action shows the specified indicator | Screen state and stated timing |
| Error recovery | Error identifies the field and recovery action | Approved message and interaction |
| User control | Cancel/back is available before a destructive commit | Journey and interaction rule |
| Recognition | Persistent label and retained choices | Screen specification |
| Consistency | Repeated action has the agreed label and behavior | Shared component/screen contract |
| Error prevention | Invalid submission explains how to proceed | Validation and presentation rule |

For each applicable heuristic identify positive and negative checks or record why a particular
check is inapplicable. Cover the usability property rather than duplicating the functional rule.
Unknown labels, timing or recovery rules become QD questions, not guessed assertions.

Use an explicitly defined SRS condition such as `NFR-01` for a usability requirement. A table ID
is a valid `# srs_ref:` target but does not create a Markdown anchor: the oracle cites its containing
section heading or an explicit anchor with the exact requirement quote.

Include `# functional:` naming the prerequisite functional feature and run ID; retain normal
AC/oracle/trace/condition and business comments. Reviewers verify the cited functional result and
each expectation. Tests cannot establish subjective aesthetics, satisfaction, survey scores or
think-aloud outcomes; those require human research and its own evidence.
