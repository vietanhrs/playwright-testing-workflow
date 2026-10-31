<!-- Template Reference: UX-spec | Version: 2.0 -->
<!-- Requires approved BRD scope (Step 51 phase A) for the same feature before writing this. -->

# UX Spec: [Feature Name]

---

## 1. Metadata

| Field   | Value                     |
|---------|---------------------------|
| Status  | DRAFT                     |
| Epic    | [Epic ID]                 |
| Feature | [Feature Name]            |
| Persona | [Guest / Registered / ... — from the product's actor list] |
| Author  | [Author Name]             |
| Date    | YYYY-MM-DD                |

---

## 2. User Goal

[One sentence: what the user is trying to accomplish.]

## 3. Entry Points

[How the user arrives at this feature from existing screens/flows.]

## 4. Platforms

[Read approved project context and BRD scope. Specify supported browser/device classes,
viewport constraints and accessibility needs. Record any differences in the user journey;
do not infer product requirements from the test environment configuration.]

## 5. States

> Cover all required states: Empty/Initial, Loading, Populated/Success, Error, Edge cases.
> See [references/ux-guide.md](../references/ux-guide.md) for the full model.

### State: [State Name]

- **Condition**: [When this state is active]
- **Display**: [What the user sees — semantic descriptions, not component names]
- **Actions → Transitions**: [What the user can do and where each action leads]
- **Feedback**: [Confirmation, error, loading signals]

> Repeat this block per state. Add more as needed.

## 6. State Flow Diagram

```mermaid
stateDiagram-v2
    [State transitions as a Mermaid state machine — see ux-guide.md §4/§7 for the shape.]
```

## 7. Out of Scope

[Explicitly list what this feature does NOT handle — prevents scope creep in Step 05.]

---

## 8. Validation Checklist

| # | Validation Item                                                                  | Status      |
|---|-----------------------------------------------------------------------------------|-------------|
| 1 | All 5 required states (Empty/Loading/Success/Error/Edge case) are covered         | Pass / Fail |
| 2 | Every transition names its trigger and destination state                         | Pass / Fail |
| 3 | No UI component names, API endpoints, or data field names appear anywhere        | Pass / Fail |
| 4 | Inter-module data pulls are described only by their visible outcome, not as steps | Pass / Fail |
| 5 | Guest vs. authenticated differences (if any) are explicit, including the auth gate | Pass / Fail |
| 6 | Out of Scope section is filled in, not left as a placeholder                      | Pass / Fail |

---

## 9. Appendix & References

| Document Type | Name / Link                | Notes                        |
|----------------|-----------------------------|-------------------------------|
| BRD | `docs/{project}/features/brd/BRD.md` and objective/scope IDs | Approved before UX |
| Supporting evidence | [Link to research, business process or approved decisions] | When relevant |
| SRS | [Link to existing SRS, or pending] | Authored/refined after screens; not a prerequisite for new UX |
| Epic manifest | [Link to local epic manifest] | Scope and approval record |
