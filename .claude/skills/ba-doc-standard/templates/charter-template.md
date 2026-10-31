# Test charters — {project}

{One file per project. Append one anchored section per feature; preserve other sections.}

<a id="{feature-slug}"></a>
## Feature Charter — {feature title}

- Project: {project}
- Platform: web
- Module: {MODULE}
- Status: draft | ready-for-test
- Sources: {paths, revisions and exact source sections}
- Analyst / date: {role / date}

### 1. Mission

{Business outcome, actor and trigger.}

### 2. Actors and scope

{Allowed/denied actors, in/out of scope, browser project and application boundary.}

### 3. Acceptance criteria

| AC-ID | Given | When | Then | Source | Oracle | Gap |
|---|---|---|---|---|---|---|
| AC-{MODULE}-01 | {state} | {action} | {one observable outcome} | {SRS condition + section} | UI / API / DATA / NOTIF | — or QD/TS ID |

### 4. Rules and data

| Rule / field | Definition | Values / constraints | Source | Gap |
|---|---|---|---|---|
| {rule} | {all branches} | {boundaries} | {section} | — |

### 5. States and transitions

{Legal and denied transitions, triggers and roles; or N/A with a reason.}

### 6. Error and edge cases

{Observable failure outcomes and applicable design-catalog groups; exclusions carry reasons.}

### 7. Preview, contracts and environment

- Storybook: {source story file and stable story/state IDs covering screen states}
- Screens: {screen specs including §13 selectors}
- API contracts: {operations consumed by frontend; approved path/revision, or pending handoff}
- Test boundary: mocked API | live application integration
- Data / accounts / environment: {prerequisites; no secrets}
- Risk map: {relative risk-map.md#feature-slug link}

### 8. Decisions and corrections

| Item | Blocks | Level | Shared review reference |
|---|---|---|---|
| {QD/TS ID} | {AC or condition} | {A/B/C} | {srs-review link} |

### 9. Readiness verdict

- Open blocking items affecting this feature: {count}
- Verdict: READY | NOT READY
- Every criterion has a source and observable expectation: yes | no
- Next step: {owner action or feature writing}
