# Test environment binding

This retained filename is a configuration worksheet for the testing workflow. It does not
require a technical design document or prescribe the host application's architecture.

| Concern | Record during adoption |
|---|---|
| Frontend | Existing framework, package manager and relevant source/component folders |
| Browsers | Supported browsers, devices, breakpoints and locale/timezone assumptions |
| Application readiness | Startup owner, command, working directory, base URL and readiness signal |
| Storybook | Framework adapter, story glob, start/build command and approved story IDs |
| Contract ownership | Authoritative API definition, revision, operation IDs, errors and generated/maintained ownership |
| Service boundary | Dependencies live versus mocked in each scope; stub responses cite the contract |
| Data lifecycle | Synthetic seed/reset, role accounts, cleanup and worker isolation |
| Authentication | Login/session setup and signed-out fixture behavior |
| Configuration | Environment variable names; values/secrets remain local or in CI |
| Review/execution | Exact commands, requested TC set, evidence directory and retention |

The sample serves a disposable in-memory request API and form on loopback port 4173.
Storybook runs separately on port 6006 and performs no API calls. The API has no database,
authentication, or external dependencies; its results demonstrate this local boundary only.
