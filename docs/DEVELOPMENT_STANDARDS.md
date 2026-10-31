# Development standards

- TypeScript test code uses strict type checking and the shared fixture export.
- Steps express intent; Page Objects own browser interactions and assertions.
- Prefer screen-contract test IDs, accessible roles, and labels over position or CSS classes.
- Use web-first assertions and observable readiness; avoid fixed sleeps.
- Keep each test's data independent. Shared environments require explicit isolation or serial execution.
- Every expected result cites a requirement; every `Then` performs a falsifiable assertion.
- Business oracles come from approved requirements; technical API expectations come from the approved contract. Keep both traceable.
- Storybook state IDs and selectors match screen specs. Mark contract-backed mocks and real-service boundaries explicitly.
- Preserve existing application stack and quality tooling during adoption.
- Run `npm run check`, `npm run test:unit`, and relevant `npm test` scenarios.
