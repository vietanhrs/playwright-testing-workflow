# Document format and stable identifiers

Use the [canonical templates](../../ba-doc-standard/SKILL.md). Keep the BRD, SRS and review
report separate. Every feature belongs to one project; each project has one current requirements
package and one shared decision report. Existing adopted documents retain stable filenames and IDs.

- BRD objectives use `BO-*`; SRS use cases `UC-*`, rules `BR-*`, lifecycles `SM-*`, journeys `PF-*`.
- Define test-condition IDs explicitly in the first column of their source table: main steps
  `UC-01-MAIN-S1`, alternatives `UC-01-A1`, exceptions `UC-01-E1`, fields `UC-01-F-TITLE`,
  transitions `SM-01-T01`, journey steps `PF-01-S1`. A business-rule ID is itself a condition.
- IDs do not derive from the current row position. Preserve them when inserting, moving or
  retiring rows. The UC catalog, section heading, explicit anchor and verification matrix agree.
- State business rules once and reference them from use cases. Maintain both UC-to-rule and
  rule-to-UC links. Record all meaningful branches and exact boundaries.
- Each screen-based UC links its screen specification and named Storybook states. Missing
  design input becomes a blocking decision with the affected screens listed, never a fabricated UI.
- Mark inapplicable sections `N/A — reason`. Keep unanswered applicable rules visible by QD ID.
- A lifecycle spanning actors or multiple consequential states needs transitions; cross-screen
  journeys need their ordered handoffs. Do not invent extra processes for a standalone screen.

Keep revision history concise. When migrating an older layout, preserve a mapping of old IDs and
paths to the new ones; update downstream citations in the same change. Do not mass-renumber.
