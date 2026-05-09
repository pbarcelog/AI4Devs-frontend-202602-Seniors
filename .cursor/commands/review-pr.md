---
description: Review a PR for regression risk and architectural consistency
---

Perform a review-first pass focused on bugs, regressions, and maintainability.

Review checklist:
1. Validate architecture consistency with `AGENTS.md`.
2. Verify Prisma/datamodel implications when backend business logic changes.
3. Check API compatibility and error handling.
4. Confirm tests cover happy path and key failure paths.
5. Highlight risks by severity with concrete file references.
6. Provide a short remediation plan.
