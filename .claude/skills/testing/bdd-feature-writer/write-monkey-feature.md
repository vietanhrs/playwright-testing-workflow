# Optional seeded exploration

The starter ships no monkey engine. Add it only when supplied scenarios or an explicit request call for bounded state exploration.

Use settled scenario/contract invariants, with an initial state, actor, deterministic seed, allowed actions, maximum steps/time and cleanup. Each invariant needs a falsifiable assertion. Guessed permissions, thresholds or state transitions cannot become acceptance oracles.

Place scenarios under `tests/e2e/features/{project}/monkey/` with `@monkey`, a classification and unique TC IDs. Implement the generator before enabling the layer. Retain seed and action history for replay. Best-effort random actions cannot suppress invariant failures.

Report observations outside the stated invariants separately. Zero matches fail the selection gate; random exploration never proves exhaustive coverage.
