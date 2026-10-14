# No fake finding (method layer — portable)

The spec-review counterpart of `no-fake-pass.md`. A spec analyst is only useful if
its findings are **real and actionable** — never invented, never opinion without a
test consequence.

## 1. Every finding is grounded in the spec
- Quote the **exact location + verbatim text** the finding is about (source name +
  section/heading/line or a short quote). A finding with no citation is not a finding.
- If the text is not there at all, that is a **MISSING** finding — say "the spec does
  not state X anywhere I read" and list what you read (so a reader can verify absence).

## 2. Every finding names a concrete test-impact
- State the one thing you **cannot test** because of it: "cannot derive the expected
  value for X", "rule A and rule B contradict — the oracle would be ambiguous",
  "no observable outcome to assert", "cannot enumerate the boundary".
- No test-impact → it is a **nit** (style/wording), reported separately, never as a
  blocking spec bug. Downstream owners route by test-impact, so a finding without one
  wastes their time.

## 3. Don't fabricate the spec
- Missing information becomes an **Open Question for BA/PO**, not an invented rule you
  then flag. Never write "the rule should be N" and treat your own guess as the spec.
- Never infer a business rule from the app's behaviour (the app may be wrong — that is
  what testing is for). The spec, not the build, is the subject here.

## 4. Severity is honest
- **Blocking (Level A)** only when test design genuinely cannot proceed (no oracle, a
  contradiction, an unenumerable case). Do not inflate a wording nit to blocking, and
  do not wave through a real oracle gap because the spec "reads fine".

## 5. Findings are falsifiable
- Write each finding so BA/PO can **close it with a specific edit or answer**. "Spec is
  vague" is not falsifiable; "§Approval does not say whether a request >3 days needs L2
  or just L1 — which is it?" is. The rescan pass must be able to check it as RESOLVED.
