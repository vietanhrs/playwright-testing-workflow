# Assess scenario readiness

Apply these lenses to the supplied scope rather than requiring a full product specification:

| Lens | Check | Finding when it matters |
|---|---|---|
| Observable outcome | Each Then has a concrete falsifiable result | UNTESTABLE |
| Unambiguity | Values, actor, timing and branches used by this case are clear | AMBIGUOUS |
| Consistency | Scenario, Examples and applicable contracts agree | CONTRADICTORY |
| Data/setup | Required initial state, role and meaningful input data are reproducible | DATA |
| Identity/scope | Unique concrete TC IDs and clear requested boundary | TRACE |
| Binding feasibility | Required controls, interfaces and observation paths are identifiable | MISSING |

A missing negative case is a suggestion unless the supplied scope or a stated coverage obligation requires it. Do not manufacture blockers from absent BRD/SRS, UX or Storybook documents. Optional design preview does not gate ordinary browser execution.

A scenario stating “works correctly” without a measurable outcome needs clarification. A scenario explicitly stating the expected message does not need another document repeating it. API response assertions and mocks require the relevant operation/shape/status contract; an ordinary browser assertion may not.

Use [test techniques](../_shared/test-design-techniques.md) to inspect actual boundaries and transitions, and [risk mapping](risk-map.md) to prioritize. Findings name the exact source and consequence. Block only the affected tests when the missing fact prevents a correct assertion or setup. Keep style issues separate.
