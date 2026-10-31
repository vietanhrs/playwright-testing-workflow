# Storybook design preview

From the repository root, run `npm run storybook` and open `http://localhost:6006`.
Run `npm run build-storybook` followed by `npm run test:storybook` for the static preview checks.

The [stories](stories/RequestForm.stories.ts) implement the [screen contract](../../docs/example/features/design/screens/RequestForm.md)
as fixed, synthetic design states. [Story mapping](../../docs/example/features/design/storybook.md)
lists stable IDs, state requirements and review scope. These previews issue no API requests.
The separate [application](../web/index.html) and [API contract](../../docs/example/contracts/openapi.yaml)
support browser integration testing through `npm test`.

This example uses the HTML/Vite adapter. Adoption can use any supported Storybook framework
while retaining the story-ID, screen-state and selector contracts. Use the
[configuration reference](https://storybook.js.org/docs/api/main-config/main-config) for adapters
and the [story format guide](https://storybook.js.org/docs/writing-stories) for CSF definitions.

Build output and browser evidence are ignored. Publishing a preview is a separate user-authorized action.
