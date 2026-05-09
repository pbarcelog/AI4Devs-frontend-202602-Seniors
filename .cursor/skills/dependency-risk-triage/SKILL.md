# Dependency Risk Triage Skill

## Purpose

Evaluate and prioritize dependency security risk with a consistent remediation approach.

## Inputs

- Target package scope (`frontend`, `backend`, or root).
- Current lockfiles and package manifests.
- Team tolerance for upgrade scope (patch/minor/major).

## Workflow

1. Run audit for relevant package scopes (`npm audit`).
2. Group findings by severity and exploitability.
3. Map vulnerable packages to reachable runtime paths when possible.
4. Propose remediation plan:
   - patch/minor upgrades first,
   - major upgrades with compatibility notes.
5. Apply lowest-risk fixes first and rerun tests for touched area.
6. Record residual risk that cannot be fixed immediately.

## Output

- Triage summary:
  - counts by severity,
  - fix plan by priority,
  - applied fixes,
  - residual vulnerabilities and mitigation notes.

## Validation Checklist

- Audit executed for correct scopes.
- Fixes categorized by risk/effort.
- Relevant tests/build checks run after updates.
- Residual risk documented explicitly.

## Rollback Notes

- Revert dependency upgrades that break runtime behavior without an immediate compatible path.
- Keep lockfile consistent with final selected versions.
