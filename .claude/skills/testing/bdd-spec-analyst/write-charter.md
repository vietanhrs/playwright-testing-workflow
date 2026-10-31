# Normalize requirements into a feature charter

The project has one `docs/{project}/quality/spec-review/charter.md`. Each feature has its own
explicit `<a id="<feature-slug>"></a>` section. Create the file for the first feature; append or
amend only the requested feature's section. Use the
[charter template](../../ba-doc-standard/templates/charter-template.md).

## Identifiers and sources

- `AC-<MODULE>-<NN>` identifies a normalized acceptance criterion. Preserve assigned IDs and
  check the whole project charter for collisions when several features share a module.
- `QD-*` and `TS-*` identify decisions/corrections in the shared SRS review. Allocate them
  from that report's existing sequence, never separately for each feature.
- Each AC cites the exact requirement condition and section. Scenarios cite the AC plus
  `# oracle:`, `# trace:` and `# srs_ref:`; an AC may require multiple boundary/branch scenarios.

## Procedure

1. [Read sources](read-sources.md), including the project's existing SRS. Reconcile matching
   requirements with the ticket and design input; do not choose a conflicting source silently.
2. Fill the feature section while applying the [analysis checklist](analyze-spec.md). A cell
   that cannot be sourced remains unresolved and references its QD/TS item.
3. Split compound outcomes into checkable ACs. Name their observation category:

   | Oracle | What the browser test observes |
   |---|---|
   | UI | Visible state, text, enabled/disabled actions and navigation |
   | API | An approved request/response contract at the frontend boundary |
   | DATA | Persisted outcome through an authorized read-back interface |
   | NOTIF | User notification or observable side effect defined in the source |

4. Check each section's completion criteria:

   | Section | Complete when |
   |---|---|
   | Mission | Business outcome, actor and trigger are stated. |
   | Actors/scope | Allowed/denied actors and tested boundary are explicit. |
   | Acceptance criteria | Applicable catalog groups have positive and negative outcomes. |
   | Rules/data | Branches and input type/range/format/required/default are defined. |
   | States | Legal and refused transitions include triggers and observable outcomes. |
   | Error/edge | Each relevant invalid input, denial and failure has a defined result. |
   | Preview | Storybook source and story/state IDs cover the specified UI states. |
   | Contracts/environment | Frontend operation dependencies, test boundary and prerequisites are listed. |

5. Write or update the [risk map](risk-map.md), including unresolved high-impact risks.
6. Add findings through [the shared review method](spec-review-report.md). Readiness counts
   unresolved blocking items that affect this feature, including project-wide decisions.
7. Mark `ready-for-test` only when no blocking item remains and each AC has a source and an
   observable result. API-contract gaps that do not affect business scenario design may be
   recorded as a step-implementation prerequisite; missing expected business behavior is blocking.

Report the feature anchor, AC count, source revisions, QD/TS IDs, risk coverage and verdict.
The feature writer receives this anchored section, not an unfiltered project-wide charter.
