# UX Spec Writing Guide — State Machine Model

Generic state-machine
authoring practice — no product or stack specifics.

## 1. Use a State Machine Model

Structure the spec around **states**, **triggers**, and **transitions**:

```
## State: [State Name]
- **Display**: What the user sees
- **User Actions**: What the user can do
- **Transitions**:
  - [trigger] → [next state]
  - [trigger] → [next state]
```

**Example:**

```
## State: Empty Cart
- **Display**: "Your cart is empty" message with a "Browse Products" CTA button
- **User Actions**: Click "Browse Products"
- **Transitions**:
  - User clicks "Browse Products" → Product Listing state
  - User adds item via quick-add → Cart With Items state

## State: Cart With Items
- **Display**: List of items with quantity, price, remove button; total at bottom; "Checkout" button
- **User Actions**: Change quantity, remove item, proceed to checkout
- **Transitions**:
  - User removes last item → Empty Cart state
  - User clicks "Checkout" → Checkout Loading state
  - User changes quantity → Cart With Items (re-render with updated total)
```

## 2. Always Describe These 5 States for Every Feature

| State | What to describe |
|-------|-----------------|
| **Empty / Initial** | What shows before any data exists |
| **Loading** | Skeleton, spinner, or placeholder |
| **Populated / Success** | The "happy path" display |
| **Error** | What happens when something fails |
| **Edge cases** | Partial data, permissions, offline |

## 3. Separate "What" from "How"

```
BAD:  "Show a modal with a fade-in animation using opacity transition"
GOOD: "Display a confirmation dialog when the user clicks Delete.
       The dialog asks 'Are you sure?' with Confirm and Cancel options.
       Confirm → deletes the item and shows a success toast.
       Cancel → returns to the previous state with no changes."
```

Describe **behavior and intent**, not implementation details.

## 4. Use a Consistent Template

```markdown
# Feature: [Name]

## User Goal
What the user is trying to accomplish.

## Entry Points
How the user arrives at this feature.

## States

### [State Name]
- **Condition**: When this state is active
- **Display**:
  - Layout / key elements visible
  - Content shown (labels, data, placeholders)
  - Interactive elements available (buttons, inputs)
- **Actions → Transitions**:
  - [User action] → [Next state] | [Side effect]
- **Feedback**: What confirms the action worked (toast, animation, inline message)

## State Flow Diagram
Inline Mermaid `stateDiagram-v2` — required, not optional. Renders natively in
Markdown viewers with no plugin, unlike PlantUML.

    ```mermaid
    stateDiagram-v2
        [*] --> Initial
        Initial --> Loading
        Loading --> Success
        Loading --> Error
        Error --> Retry
        Retry --> Loading
    ```
```

## 5. Describe Transitions Explicitly

For each transition, specify:

- **Trigger**: What causes it (click, timeout, API response)
- **From → To**: Which states are connected
- **Feedback during transition**: Loading indicator, disabled button, optimistic update
- **Rollback**: What happens if the transition fails mid-way

```
Transition: Submit Form
- Trigger: User clicks "Submit"
- From: Form Filled → Submitting
- During: Button shows spinner, form inputs disabled
- Success: Submitting → Success Confirmation
- Failure: Submitting → Form Filled (restore inputs, show inline error above submit button)
```

## 6. Call Out Conditional Display Logic

```
## Display Rules
- Show "Edit" button only if: user is the owner OR has admin role
- Show item count badge only if: count > 0
- Truncate description at 120 chars with "Show more" link if longer
- On mobile (below the product's `mobile` breakpoint — see design.md §Breakpoints): collapse sidebar into hamburger menu
```

## 7. Real-World Example Putting It All Together

```markdown
# Feature: Password Reset

## User Goal
Regain access to their account by resetting their password.

## Entry Point
"Forgot password?" link on the Login screen.

## States

### 1. Email Input
- **Display**: Email text field, "Send Reset Link" button, "Back to Login" link
- **Validation**: Inline error if email format is invalid (on blur)
- **Actions**:
  - Submit valid email → Sending state
  - Click "Back to Login" → Login screen

### 2. Sending
- **Display**: Same form, button shows spinner + "Sending...", inputs disabled
- **Transitions**:
  - API success → Confirmation state
  - API error (rate limit) → Email Input + toast "Too many attempts, try later"
  - API error (other) → Email Input + toast "Something went wrong"

### 3. Confirmation
- **Display**: Checkmark icon, "Check your email" heading,
  "We sent a link to u***@example.com", "Resend" link (disabled for 60s with countdown)
- **Actions**:
  - Click "Resend" (after cooldown) → Sending state
  - No action for 10 min → link expires (handled server-side)

### 4. New Password (via email link)
- **Display**: Two password fields (new + confirm), strength indicator, "Reset" button
- **Validation**: Passwords must match, min 8 chars, strength meter updates on keyup
- **Actions**:
  - Submit matching valid passwords → Resetting state
  - Passwords don't match → inline error under confirm field

### 5. Reset Complete
- **Display**: Success message, "Go to Login" button
- **Auto-redirect**: Navigate to Login after 5s if no interaction
```

---

**Key principles summary:**
1. Think in **states**, not screens
2. Every state needs: display, actions, transitions
3. Always cover empty, loading, success, error, and edge cases
4. Describe behavior and intent, not implementation
5. Make transitions explicit with trigger, feedback, and rollback
