# No fake pass

Every Then must assert a falsifiable outcome grounded in the approved source. Never copy the
observed value into the expected value, catch assertion errors, remove assertions, add skips,
or weaken a locator/expectation just to clear a failure. Do not claim coverage that did not run.

A known defect may be tagged `@known-fail` with a linked issue and unchanged oracle. A passing
known-fail is an unexpected result requiring review: the application may have been fixed, the
fixture may have changed, or the test may have weakened. Do not assume which explanation is true.
Remove the marker only after confirming the approved behavior and reviewing the fix.

The bundled machine gate is strict: failed, skipped, flaky, expected-failure, and missing selected
cases prevent PASS. No known-defect waiver is configured. A team may adopt an explicit documented
waiver policy, but must keep accepted defects visible and cannot report them as passed.

Reruns diagnose transient failures. They do not erase the original result or prove a deterministic
assertion failure harmless. Preserve the run ID, command, environment context, and all attempts.
