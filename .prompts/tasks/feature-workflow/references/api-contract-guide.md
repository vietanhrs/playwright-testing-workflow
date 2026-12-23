# Existing API contracts as test inputs

Read the existing authoritative API definition when a scenario exercises a service boundary.
Record operation IDs, request/response/error expectations, revision and dependency mode in the
[contract binding](../assets/api-contract-template.md). No API design stage is required.

Check stub payloads and technical assertions against the contract. UI expected outcomes come
from the supplied scenario. A conflict becomes an owner decision; do not rewrite either source
silently. API-free scenarios record no API boundary rather than inventing an OpenAPI file.

A stubbed outage proves frontend handling of that response. It does not prove live service
availability or recovery. A live dependency run still needs deterministic data and cleanup.
