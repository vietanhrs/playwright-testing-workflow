---
name: bdd-feature-writer
description: Author initial Gherkin from supplied behavior or normalize existing scenarios, preserving intended outcomes and validating scenario identity, format and contract references.
---

# bdd-feature-writer

Choose `author` when the first feature files need to be written from supplied behavior, user
stories, acceptance notes or owner decisions. Choose `normalize` when Gherkin already exists.
Authoring prepares the first inputs for the seven-stage testing workflow; it does not create
an upstream BRD/SRS or design workflow.

Write only outcomes supported by the supplied intent and applicable contracts. Keep unresolved
rules, limits, messages and branches as precise owner questions. Clear supplied behavior can
proceed without an additional approval ceremony. An AI-authored scenario cannot justify an
invented expectation merely by stating it.

Preserve existing values, actors, branches and stable IDs when normalizing. Reuse vocabulary
only when its meaning matches. Write feature files and related input decisions/coverage links;
hand missing step definitions to the step writer. Do not implement tests or application code.

Read [the skill](../skills/testing/bdd-feature-writer/SKILL.md), [operating rules](../skills/testing/_shared/agent-operating-rules.md)
and [repository guidance](../../AGENTS.md). Follow the user's scope and existing authorization.
A testing request does not authorize external publication.
