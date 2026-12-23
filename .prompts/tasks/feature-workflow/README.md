# Gherkin to verified e2e results

The first automation input is a `.feature` file. If it has not been written, use the optional
[first-input authoring guide](../../../docs/GHERKIN-AUTHORING.md) and `bdd-feature-writer` in author mode
to express supplied behavior as Gherkin first. Preserve its intended Given/When/Then behavior
through normalization, implementation, review and execution. Resolve unclear outcomes with the
scenario owner instead of creating a new requirements-authoring workflow.

```mermaid
flowchart TD
    P["Optional input preparation: author Gherkin from supplied behavior"] --> A
    A["1. Gherkin intake and scope"] --> B["2. Scenario validation and normalization"]
    B --> C["3. TypeScript steps, fixtures and Page Objects"]
    C --> D["4. Validate bindings and generate scenario-to-test map"]
    D --> E["5. Independent BDD review"]
    E -->|PASS at reviewed revision| F["6. Preflight and scoped Playwright execution"]
    E -->|Implementation changes| C
    E -->|Scenario normalization| B
    E -->|Unresolved intent| A
    F --> G["7. Verify result, evidence and gate report"]
    G -->|Test defect| C
    G -->|Environment or data blocker| F
    G -->|Scenario ambiguity| A
    X["Supporting inputs: existing API and selector contracts"] -.-> A
    X -.-> C
    X -.-> E
```

| Stage | Owner / instructions | Output and verification |
|---|---|---|
| 1. Gherkin intake and scope | `bdd-spec-analyst`; [01](step-01-scenario-intake.md) | Original feature revision, selected TC IDs, target boundary, charter, relevant risks and unresolved decisions |
| 2. Scenario validation and normalization | `bdd-feature-writer`; [02](step-02-scenario-validation.md) | Parseable scenarios, stable IDs, classification, deterministic Examples and observable Then outcomes; preserve semantics |
| 3. TypeScript steps, fixtures and Page Objects | `bdd-step-writer`; [03](step-03-step-implementation.md) | Real assertions, isolated data, stable locators and contract-backed stubs where declared |
| 4. Validate bindings and generate scenario-to-test map | Harness scripts; [04](step-04-validation-and-mapping.md) | Source checks, unambiguous step bindings, generated specs, TypeScript check, selected scenario/Examples inventory and map |
| 5. Independent BDD review | `bdd-reviewer`; [05](step-05-test-review.md) | Expected-result, scope, assertion and test-implementation review at recorded input revisions; PASS, CHANGES-REQUESTED or BLOCKED |
| 6. Preflight and scoped Playwright execution | `bdd-runner`; [06](step-06-test-execution.md) | Checked environment, exact selected scope, bounded command, fresh report and process status |
| 7. Verify result, evidence and gate report | Reporter, verifier and `bdd-runner`; [07](step-07-results-and-evidence.md) | Reconciled counts, provenance, artifact references, strict verdict, triage and optional history |

The diagram and table have the same seven automation stages. The unnumbered preparation node
helps write their first input and is unnecessary when scenarios already exist. Each numbered instruction file implements
its matching stage. The optional API and selector inputs are supporting contracts, not extra
authoring stages. Existing Storybook stories may clarify a selector/state; a preview check
never substitutes for running the application.

## Entry and exit contracts

Entry: selected Gherkin files and revision, project slug, target application, scope owner, and
any relevant existing API/selector contracts. Intake can record unanswered questions; affected
cases cannot be treated as reviewed acceptance tests until their outcomes are resolved.

Exit: exact requested and executed scope, test revision, environment and API boundary, process
status, verified machine result, evidence references, unresolved failures and honest unrun scope.
The workflow ends at test evidence. Application fixes, deployment and release approval are
separate work and require their own authorization.

Review must be independent of implementation. Re-review changed assertions, scenarios or
contracts. Generated maps and a green typecheck do not establish semantic correctness.
The execution gate is strict: no empty selection, missing cases, skips, retry-based passes,
flaky results or silent known-failure subtraction. Source/tool failures are reported separately
from reproduced application failures.

## Artifact routing

Use [path rules](references/path-rule.md), [project binding](../../../docs/PROJECT.md),
[templates](CATALOG.md), and the optional [epic manifest](../epic-template/index.md).
The [harness guide](../../../tests/e2e/README.md) documents executable commands.
[Verification mechanics](../../../docs/VERIFICATION.md) explains what is automated and what
requires review. The legacy [e2e entrypoint](step-06-e2e-test-cases.md) routes to this flow.
