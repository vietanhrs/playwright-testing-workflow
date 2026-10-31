# Step 07 — API contract design or adoption

## Entry and boundary

Start after joint SRS/screen/Storybook approval, alongside charter and Gherkin authoring.
Finish the relevant contract and fixture expectations before test step implementation.
This stage defines the frontend's API boundary; it does not design backend internals or implement
services. When the feature has no API, record `N/A` with a reason in the contract notes.

## Inputs and outputs

Read the approved SRS, relevant screen states and existing API contract. Write
`docs/{project}/contracts/api-contract.md` with [the contract template](assets/api-contract-template.md).
For REST, adopt or author `docs/{project}/contracts/openapi.yaml`; for another protocol, record
its machine-readable contract path and equivalent validation command. Reference a generated
contract's source and generation command rather than editing its output by hand.

## Procedure

1. Map each screen's data/action need to an existing operation before proposing a new one.
2. For each operation, record request fields and constraints, success/error shapes and exact
   client-visible error codes, authorization context, preconditions and observable side effects.
   Link rules to SRS UC/BR/AC IDs and the affected screen state.
3. Define frontend behavior for each relevant response: loading, success, validation, denied,
   conflict, retryable error and interrupted request. Unspecified behavior is a source question.
4. Record deterministic fixture examples for the frontend integration suite. Mocked handlers
   must match the approved contract; invented permissive responses cannot prove the feature.
5. Record the test target and API boundary separately: Storybook or application UI; mocked,
   live or not-applicable API. For live runs, name the test environment, role/data setup and
   reset policy without committing credentials. For mocked runs, state what backend behavior
   remains unverified.
6. Validate the contract using the host project's actual validator/generator. Review the
   contract and examples with its owner, record revision/approval, and hand off to `bdd-step-writer`.

If API behavior changes, update the contract, fixture examples, affected scenarios and
traceability together. Keep expected business results grounded in SRS, not in a fixture or
observed response. [The contract guide](references/api-contract-guide.md) gives the review bar.
