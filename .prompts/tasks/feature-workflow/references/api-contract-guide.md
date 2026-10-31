# API contract review for frontend tests

Read the approved SRS and screen states first. The contract defines the network boundary used
by test fixtures and the frontend; business intent remains owned by the SRS.

Every in-scope operation names its method/path or protocol identity, authorization context,
request fields/constraints, success shape, client-visible error codes/messages, preconditions
and observable effects. Map each response to a screen state and UC/AC; include meaningful
permission, conflict, retry and transport-failure behavior. Cite missing decisions instead of
inferring them from a running server.

Adopt an existing authoritative contract when it fits. Generated contracts stay generated;
record the source, revision, generator and validation evidence. A hand-authored contract is
reviewed with the responsible API owner. Do not duplicate the same schema into prose: link
operations and use concrete fixture examples to clarify observable values.

For mocked tests, document the handler/fixture source and its contract match. Unhandled requests
must not silently reach an unintended service. For live tests, document environment readiness,
roles, deterministic seed/reset and what state the test may change. Credentials remain external.
For an API-free feature, explain N/A and the local behavior being tested.

Review contract and fixture changes together with affected source references and assertions.
API contract validation proves shape, not business behavior or backend execution.
