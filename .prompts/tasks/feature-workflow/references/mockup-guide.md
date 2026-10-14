# Mockup guide

Choose one representation per feature: static HTML or Storybook stories. Both must implement
the approved screen's state and selector contracts. Mockups are review artifacts; browser
acceptance tests ultimately exercise the application, not a drawing of it.

For HTML, use `docs/{project}/mockup/screens/<ScreenName>.html` with shared CSS/JS only when
needed. Make empty, loading, populated, error, and edge states inspectable using state controls
or separate pages. Include keyboard and responsive behavior that reviewers need to assess.

For Storybook, use the host application's existing builder and component framework. Create one
story per meaningful state and a stable story ID. Record story source paths and the command that
serves/builds them. Component interaction tests supplement full application journeys.

Maintain a mockup index: screen spec, state, HTML path or story ID, selector coverage, review status.
Record any omitted state with rationale. Do not add business behavior in mockup code; update the
UX/screen source first. Submit the screen spec and mockups together for Gate 1 review.
