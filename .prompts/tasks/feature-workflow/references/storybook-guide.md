# Storybook preview contract

Storybook is required for the design preview. Use the host application's component framework
and Storybook builder; [the runnable example](../../../../examples/storybook/README.md) demonstrates
this repository's setup. Record the actual source/build commands in the preview map rather than
assuming a framework or inventing a command.

## State and selector coverage

Use [the preview template](../assets/storybook-preview-template.md) to map each screen and
meaningful state to a stable story ID, source path, fixture, selector rows and source requirement.
Cover initial/empty, loading, success, validation/error and relevant permission/recovery states.
Record N/A with rationale instead of fabricating a state the feature cannot enter.

Stories use screen §13 selectors and exact approved UI copy. Deterministic synthetic fixtures
make each state repeatable. Changing a state or selector requires a screen-contract update;
a story is never a second source of business rules. Keep mock fixtures consistent with the
API contract once it is adopted; unresolved response shapes are explicit gaps.

## Shared shell and journeys

A shared decorator may provide navigation/global chrome and one content region. Screen stories
then render only their content. Choose a shell based on the actual application; a shell-free
single-screen feature is valid. Optional journey stories compose existing approved components
and navigation, preserve state/selector ownership, and do not fork every screen's markup.

## Review evidence

Build and open the preview. Record the source revision, story IDs and states actually inspected,
keyboard/focus behavior, accessible labels, responsive conditions and remaining gaps. Submit
this record with the screen specifications and SRS for one joint approval. Screenshots can
illustrate the SRS but do not replace runnable stories or prove interaction behavior.

## Test boundary

A Playwright run may target Storybook's story canvas for frontend integration checks or an
application environment for broader browser journeys. Record that choice and the API boundary
(mocked/live/not applicable). Successful Storybook checks do not establish that an application
build or live backend passed. The test runner reports these scopes separately.


Optional [shell decorators](../step-04a-app-shell.md) and
[journey walkthroughs](../step-05b-prototype.md) reuse this workspace and preview map.
