# Web Security Review Skill

## Purpose

Perform a structured security pass for frontend/backend web changes focused on baseline protections and common web risks.

## Inputs

- Changed files and affected endpoints/pages.
- Deployment target details (if available).
- Existing security constraints from `AGENTS.md` and `.cursor/rules/security.mdc`.

## Workflow

1. Identify security-sensitive changes:
   - auth/session flows,
   - input handling,
   - HTML rendering,
   - external script/style loading.
2. Verify validation boundaries:
   - client validation used for UX only,
   - server-side validation enforced for all trusted operations.
3. Check secrets exposure risk:
   - no credentials/tokens in frontend code,
   - no sensitive values in `REACT_APP_*`.
4. Check baseline headers/CSP/SRI expectations in touched scope.
5. Evaluate OWASP-oriented risks:
   - XSS,
   - CSRF for state-changing actions,
   - clickjacking controls,
   - insecure dependency exposure.
6. If deployed URL exists, run securityheaders.com and Mozilla Observatory checks.

## Output

- Findings prioritized by severity with:
  - risk statement,
  - affected files/areas,
  - concrete remediation proposal.

## Validation Checklist

- Validation boundary reviewed.
- Secrets leakage checked.
- Header/CSP/SRI implications reviewed.
- OWASP checks considered for touched features.
- External audit tools run when deployed URL is available.

## Rollback Notes

- Revert changes that broaden script/source policies without clear justification.
- Prefer conservative defaults when security intent is uncertain.
