# Business language

The BRD explains outcomes and scope; the SRS explains what the system must do for its actors.
Use the product's business vocabulary, explicit conditions, exact limits and observable outcomes.

| Requirement concern | Document |
|---|---|
| Allowed actions, ownership, duplicate handling, transitions, repeated actions and recovery | SRS |
| Visible states, component behavior, labels and stable selectors | Screen specification |
| Rendered states and interactions to review | Storybook |
| Operation, request/response shape, status, error envelope and authentication contract | API contract |

For example, “The owner can cancel an unsubmitted request; the request remains visible as cancelled”
is a business rule. A selector, response status, route or field serialization is a separate interface
contract. Cite both when a frontend test crosses that boundary; do not replace one with the other.

Each rule names all applicable outcomes. Undefined wording such as “valid,” “fast” or “appropriate”
needs a source-defined criterion. An exact user-facing message may be a requirement when an owner
fixed its wording. Otherwise document the required meaning and let the design approval settle copy.
