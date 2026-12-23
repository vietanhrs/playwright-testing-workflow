# Test environment binding

This worksheet binds the harness to an existing application; it is not a technical design.

| Concern | Record during adoption |
|---|---|
| Frontend | Framework, package manager, target URL and relevant component locations |
| Browser matrix | Browsers, viewport, locale, timezone and worker policy |
| Target build | Application build/deployment identity when available; otherwise explicitly unknown |
| Readiness | Startup command, working directory, owner, health check and timeout |
| Selectors | Accessible locators or stable test IDs and their authoritative mapping |
| API contracts | Definition, revision, operation IDs, errors and contract owner |
| Dependency boundary | Live/mocked/none per scenario; stubs cite applicable contracts |
| Data and authentication | Synthetic seed/reset, role accounts, session setup, isolation and cleanup |
| Configuration | Environment variable names; secrets stay outside version control |
| Verification | Structured commands, requested TC set, reviewed revision, timeout and evidence path |
| Optional preview | Existing Storybook reference when useful; separate from application e2e |

The sample serves an in-memory request API and form on loopback port 4173, without accounts,
a database, or external dependencies. Its service-error scenario declares a stubbed response;
its submission and correction journey use the local service.
