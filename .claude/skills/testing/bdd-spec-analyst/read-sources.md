# Read and reconcile sources

Accept an authorized issue reference, direct repository documents or pasted specifications.
A tracker is optional. Follow relevant linked sources to close the requirement context. Record
inaccessible content as an open QD question; never guess it or expose credentials attempting access.

Resolve the project once. Read approved BRD/SRS, UX, screen specifications and Storybook state
references from the [source map](../_shared/doc-sources.md). Record source paths, revisions and
precise sections. Read API contracts when frontend request/response expectations depend on them.

Cross-check an existing SRS in every input mode:
- Matching requirement agrees: cite its approved UC/BR and condition.
- Matching requirement disagrees: quote both sources and raise a decision. A change request
  can propose different behavior but does not silently amend approved requirements.
- No matching requirement: record a new requirement needing an authoring/approval pass.
- No SRS: record that absence; business input can be analyzed, but do not label an unapproved
  package ready for the full documented testing workflow.

Distinguish requirements, approved presentation/interface contracts, observations and assumptions.
A running app, Storybook output or existing test supplies no independent authority for a business rule.
Read source story files to confirm preview coverage, not to invent expected text or data.
List every source actually read and its role. Review contradictions with their test impact.
