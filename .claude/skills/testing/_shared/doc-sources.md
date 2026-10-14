# Source hierarchy

1. Approved BRD/SRS defines required business behavior and expected results.
2. Approved UX specifies journeys and visible states.
3. Approved screen specs define component behavior, UI copy, and selector contracts.
4. The ready-for-test charter normalizes these into acceptance criteria without changing them.
5. Application source helps locate UI elements and understand implementation; it cannot silently override requirements.

Record conflicts rather than choosing whichever source makes tests pass. Cite a repository path,
section/requirement ID, and short exact quote in each scenario's `# oracle:`. Translate non-English
source facts into English documentation during adoption while preserving source locations.
Read [project NFRs](../../../../docs/NFR.md) for any applicable measurable requirements.
