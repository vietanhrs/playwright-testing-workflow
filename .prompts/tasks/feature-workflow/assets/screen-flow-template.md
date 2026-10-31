# Screen flow — {feature-slug}

Status: Draft · Source revision: {revision} · Owner role: {role}

## Goal, actor and preconditions

[Approved BRD objective, UX journey and UC IDs. Entry routes, authentication/permission state
and required starting data. Keep unknown requirements as shared review questions.]

## Journey

| Step | Current screen / state | Action and guard | Next screen / state | Visible outcome | Story ID |
|---|---|---|---|---|---|
| {number} | {screen spec and state anchor} | {event} | {destination} | {approved result} | {preview story} |

Include main, alternate and failure/recovery paths. Describe browser back/refresh or cancellation
when the approved contract includes them. Optional interactive walkthroughs use Storybook
stories/decorators and do not replace the required screen/state preview map.

## Data and state handoff

| Transition | Data / state preserved | Data reset | Source rule |
|---|---|---|---|
| {from → to} | {logical fields} | {fields} | {UC/BR reference} |

## Outcome and traceability

[Final user-visible success, error or cancellation result; covered UC/BR IDs; unresolved gaps;
link to `docs/{project}/features/design/storybook.md`.]
