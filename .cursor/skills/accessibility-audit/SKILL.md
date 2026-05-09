# Accessibility Audit Skill

## Purpose

Run a consistent accessibility review for meaningful frontend changes, combining automated detection and manual checks.

## Inputs

- Affected pages/components and user flows.
- Local URL and, if available, preview/production URL.
- Current accessibility baseline:
  - WCAG 2.2 AA target.

## Workflow

1. Define scope of changed UI paths.
2. Run automated checks on scoped pages:
   - axe-core (or equivalent integration),
   - eslint `jsx-a11y` rules,
   - Lighthouse accessibility audit.
3. Run manual keyboard-only checks:
   - tab order,
   - focus visibility,
   - activation of interactive elements.
4. Run manual screen-reader sanity pass (VoiceOver or NVDA):
   - landmark navigation,
   - form labels/announcements,
   - button/link naming clarity.
5. Verify semantic-first markup and minimal ARIA usage.
6. Review contrast and text readability on key views.

## Output

- Audit report with:
  - issues grouped by severity,
  - impacted components/pages,
  - recommended fixes and quick wins,
  - remaining manual-test gaps (if any).

## Validation Checklist

- Automated and manual checks both executed.
- Keyboard navigation and focus states verified.
- Form labels and image alt text reviewed.
- Landmark and semantics reviewed.
- Findings mapped to specific screens/components.

## Rollback Notes

- Revert accessibility changes that introduce regressions in keyboard navigation or screen-reader announcements.
- Prefer native semantic controls over custom ARIA-heavy widgets unless custom behavior is required.
