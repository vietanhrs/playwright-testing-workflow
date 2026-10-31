# Storybook state mapping

Status: illustrative design package. No production sign-off is implied.

- Start: `npm run storybook` from repository root; preview at `http://localhost:6006`.
- Build/check: `npm run build-storybook` then `npm run test:storybook`.
- Story source: [RequestForm.stories.ts](../../../../examples/storybook/stories/RequestForm.stories.ts).
- Screen contract: [RequestForm](screens/RequestForm.md); requirements: [UC-01](../srs/requests.md#uc-01).
- Fixture boundary: fixed synthetic states; zero live service requests.

| Story ID | Screen state | Requirement / rule | Review focus |
|---|---|---|---|
| screens-requestform--empty | Empty | UC-01 | Label, initial values and action |
| screens-requestform--required | Invalid | UC-01-E1 | Error text and invalid-field semantics |
| screens-requestform--submitting | Submitting | UX pending state | Status and disabled action |
| screens-requestform--confirmed | Confirmed | UC-01-MAIN-S2 | Confirmation text and hidden error |
| screens-requestform--service-error | ServiceError | UC-01-E2 | Retry message and retained title |

To inspect a state directly, use `/iframe.html?id=<story-id>&viewMode=story` on the preview server.
The preview browser checks verify all five states against the selector contract. They are
reported separately from the application integration tests and do not establish live API behavior.
