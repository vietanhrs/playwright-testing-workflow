# Architecture and environment contract

Status: TEMPLATE. Record the target application's actual stack; this workflow does not prescribe it.

| Concern | Record during adoption |
|---|---|
| Platforms | Supported browsers, devices, breakpoints, accessibility expectations |
| Source layout | Frontend, API, shared components, generated code |
| Startup | Exact commands, working directories, readiness URL, ports |
| Data | Seed/reset procedure, synthetic accounts, worker isolation |
| Authentication | Login mechanism and per-role fixture policy |
| APIs | Hand-maintained versus generated contracts and source of truth |
| Quality commands | Existing lint, typecheck, unit, build, and migration commands |
| Test environment | Base URL supplied by environment; never commit credentials |

Harness stack: TypeScript, Playwright, playwright-bdd. Default browser: Chromium.
The included example starts on loopback port 4173 and needs no backend or account.
