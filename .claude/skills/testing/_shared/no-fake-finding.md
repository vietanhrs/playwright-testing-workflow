# No fake findings

Every actionable finding names its source location, relevant quote or observation, and a concrete effect on an in-scope test. For absent information, identify the searched inputs and the exact assertion or setup that cannot be determined.

Do not invent a business rule and then report the supplied scenario as violating it. Application behavior is evidence of actual behavior, not the reference for expected behavior. A proposed extra scenario is a coverage suggestion, not proof that the supplied scope is incomplete.

Keep severity proportional. A missing oracle, contradiction or broken binding can block the affected scenario. Wording and optional upstream artifacts do not block an otherwise executable test. State what specific answer or correction would resolve the finding.

Before classifying a failure as a product defect, check the scenario/contract, actual assertion, selected account, seeded data, environment and evidence. Reproduce when needed within the authorized scope. A timeout alone does not identify the cause. Distinguish product, scenario, script and environment defects; retain uncertainty when the evidence cannot decide.

Deduplicate findings against the shared review and known-issue references. An issue's existence does not prove that the current failure has the same cause. Never fabricate screenshots, run commands, issue links or review approvals.
