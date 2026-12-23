# Automation quality constraints

Set project-specific targets only when a source scenario or supporting contract provides them.
Do not invent response-time, accessibility, availability or retention targets.

The harness requires bounded execution, deterministic fixture isolation, honest scope accounting,
redacted evidence, stable IDs, and a strict gate. Configure browser support, timeouts, worker
limits, retries and artifact retention in the adopting project and record them in the charter.
A performance or accessibility check needs an explicit scenario, suitable measurement method,
and acceptance threshold. A passing functional browser test does not prove either property.
