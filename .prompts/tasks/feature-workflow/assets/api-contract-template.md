# Existing API contract binding — {project}

Contract: {authoritative file/URL and revision}. Owner: {role}. Boundary: {live/mocked/none}.
If no API applies, record N/A with a reason; do not fabricate a schema.

| TC IDs | Operation | Request / fixture | Response / error contract | Expected UI outcome | Dependency mode |
|---|---|---|---|---|---|
| {ids} | {operation} | {input} | {status/schema/error} | {Then reference} | {live/mock} |

Adopt the existing contract. Unclear or contradictory protocol expectations are owner decisions,
not permission to design a new API. A passing stub validates the frontend against that stubbed
contract only. Link actual schema and version when a scenario checks payload/status behavior.
