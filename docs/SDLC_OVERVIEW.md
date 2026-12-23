# Testing flow overview

This repository owns the testing segment: existing Gherkin → scenario validation → steps and
Page Objects → binding checks and scenario-to-test mapping → independent BDD review → scoped
Playwright execution → verified evidence and result. The authoritative
[diagram and matching table](../.prompts/tasks/feature-workflow/README.md) include every stage.

The feature writer supports optional [authoring of first inputs](GHERKIN-AUTHORING.md) from supplied
behavior/acceptance notes, and normalization of existing scenarios. Neither mode requires a BRD/SRS. Existing API and selector contracts feed implementation and review. Business/design
authoring and application delivery remain outside this repository.

Coverage, review, and execution answer different questions: whether cases have bindings,
whether those bindings faithfully test the expected behavior, and what actually happened.
A result report must preserve those distinctions and the live/mocked API boundary.
