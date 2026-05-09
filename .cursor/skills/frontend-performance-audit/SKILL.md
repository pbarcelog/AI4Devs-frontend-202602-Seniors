# Frontend Performance Audit Skill

## Purpose

Run a repeatable performance review for meaningful frontend changes and produce actionable recommendations with evidence.

## Inputs

- Changed pages/components and expected user flows.
- Local dev URL and, when available, preview/production URL.
- Current Core Web Vitals targets:
  - LCP < 2.5s
  - INP < 200ms
  - CLS < 0.1

## Workflow

1. Scope pages impacted by the change.
2. Run local Lighthouse for those pages (mobile first).
3. If a deployed URL exists, run PageSpeed Insights for the same pages.
4. Compare before/after metrics when baseline is available.
5. Identify likely causes:
   - large initial JS,
   - non-lazy non-critical components,
   - heavy image payloads or missing responsive images,
   - layout shifts from unsized media/content.
6. Propose prioritized fixes with expected metric impact.

## Output

- Short report with:
  - measured values (LCP, INP, CLS),
  - pass/fail against targets,
  - top 3 risks,
  - recommended fixes (effort vs impact).

## Validation Checklist

- Measured at least one impacted route.
- Used Lighthouse locally.
- Used PageSpeed Insights when deployed URL exists.
- Included CWV targets and current status.
- Recommendations are specific to changed code paths.

## Rollback Notes

- Do not keep performance optimizations that degrade UX or maintainability without measurable gains.
- Revert speculative changes if no metric improvement is observed.
