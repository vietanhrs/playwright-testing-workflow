# UI and functional classification

Use exactly one tag according to the primary asserted outcome:

- `@ui`: presentation, labels, visibility, ordering, rendered state or responsive layout.
- `@fn`: behavior, navigation, permissions, data changes, calculations or side effects.

If a scenario meaningfully tests both, keep the original intent and choose its primary outcome; split it only when that preserves the supplied scope and trace. A title rendering is UI; submitting and observing a saved record is functional even though the browser displays the result.
