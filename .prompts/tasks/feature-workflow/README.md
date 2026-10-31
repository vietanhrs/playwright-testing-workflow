# Requirements to frontend integration tests

This workflow produces approved business/design contracts, a required Storybook preview,
and traceable Playwright tests of the frontend. It supports a controlled mocked API boundary
or an explicitly configured live API. Test reports identify which boundary actually ran.

Use one non-empty `{project}` slug in documentation and tests. New projects use the layered
paths in [the path guide](references/path-rule.md). Existing approved documents may be adopted
by recording their revisions and checking them against the same contracts. Do not create a
second BRD/SRS just to satisfy a folder example.

```mermaid
flowchart TD
    A["1. Business evidence"] --> B["2. BRD and scope approval"]
    B --> C["3. UX specification"]
    C --> D["4. Screen specifications"]
    D --> E["5a. Storybook preview"]
    D --> F["5b. SRS"]
    E --> G["6. Joint design approval"]
    F --> G
    G --> H["7a. Test charter and risk map"]
    G --> I["7b. API contract"]
    H --> J["8. Gherkin scenarios"]
    J --> K["9. TypeScript steps and Page Objects"]
    I --> K
    K --> L["10. Validation, traceability and coverage"]
    L --> M["11. BDD review"]
    I --> M
    M --> N["12. Playwright execution"]
    N --> O["13. Evidence and gate report"]
```

| Diagram stage | Instructions / owner | Required output |
|---|---|---|
| **1. Business evidence** | [00 workspace](step-00-create-epic.md), [01 research](step-01-business-research.md), [50 strategy](step-50-strategy-analysis.md); existing approved inputs may substitute | Sources, actors, scope, decisions and explicit gaps |
| **2. BRD and scope approval** | [51 phase A](step-51-radd.md#phase-a--brd), `bdd-ba` author then review; business owner approval | `features/brd/BRD.md` |
| **3. UX specification** | [04](step-04-ux-design.md) | `features/design/ux/{feature-slug}.md`: journeys and states |
| **4. Screen specifications** | [05](step-05-screen-ui-design.md), `bdd-ba` author then review | `features/design/screens/{screen}.md`: components, behavior and §13 selector contract |
| **5a. Storybook preview** | [05a](step-05a-storybook-preview.md) | Runnable stories and `features/design/storybook.md` mapping screens/states to story IDs |
| **5b. SRS** | [51 phase B](step-51-radd.md#phase-b--srs), `bdd-ba` author then review | `features/srs/SRS.md`: UC/BR/NFR IDs, expected behavior, links to screens/stories |
| **6. Joint design approval** | Business/design owners | One recorded approval of **SRS + screen specs + Storybook preview** at named revisions |
| **7a. Test charter and risk map** | [06](step-06-e2e-test-cases.md), `bdd-spec-analyst` | Product `quality/spec-review/charter.md` and `risk-map.md`, one section per feature; decision cards in `quality/srs-review/srs-review.md` |
| **7b. API contract** | [07](step-07-api-design.md), contract owner | `contracts/api-contract.md` plus `contracts/openapi.yaml` or the adopted contract; explicit N/A when no API applies |
| **8. Gherkin scenarios** | [06](step-06-e2e-test-cases.md), `bdd-feature-writer` | `tests/e2e/features/{project}/**/*.test.feature` with AC IDs, TC IDs, oracles and source references |
| **9. TypeScript steps and Page Objects** | [06](step-06-e2e-test-cases.md), `bdd-step-writer` | Namespaced test code, fixtures and contract-based API setup |
| **10. Validation, traceability and coverage** | [06](step-06-e2e-test-cases.md), local validators | Requirement-to-test map, SRS coverage inventory and validation evidence |
| **11. BDD review** | [06](step-06-e2e-test-cases.md), `bdd-reviewer` | Test quality/coverage findings and review verdict |
| **12. Playwright execution** | [06](step-06-e2e-test-cases.md), `bdd-runner` | Actual results from the declared application or Storybook target and API boundary |
| **13. Evidence and gate report** | Reporter and `bdd-runner` | Machine result, screenshots/traces, triage and honest not-run scope |

All document paths in the table are relative to `docs/{project}/` unless they start with
`tests/`. Stage numbers identify the diagram/table; instruction filenames retain their
established numbers. Step 51 runs twice: BRD before UX and SRS after screens. Storybook and
SRS can be authored in parallel, but both must exist before joint approval. Early wireframes
are design inputs; the required Storybook preview realizes the screen contract.

API design/adoption runs alongside charter/scenario authoring after joint approval. Its
contract and mocked-versus-live test policy must be ready before API-dependent step implementation. A
backend-free feature records N/A with a reason; this does not waive Storybook or browser tests.

An optional [application shell](step-04a-app-shell.md) uses a shared Storybook decorator; an
optional [walkthrough](step-05b-prototype.md) composes stories with approved navigation. Both are optional preview aids and create no extra
approval gate. This workflow ends with frontend test evidence; application delivery is outside
its scope. Release approval remains a separate owner decision.

Optional [solution analysis](step-02-business-solution.md) and
[process analysis](step-03-business-process.md) feed the BRD. Use the
[epic manifest](../epic-template/index.md) to record scope and approvals, the
[resource catalog](CATALOG.md) to find templates, and the
[test harness guide](../../../tests/e2e/README.md) for executable commands.
