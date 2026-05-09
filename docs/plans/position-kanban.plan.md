# Position Kanban Implementation Plan

Reference spec: `docs/specs/position-kanban.spec.md`

## Status Legend

- `[ ]` pending
- `[-]` in progress
- `[x]` done
- `[!]` blocked

## Phase 0 - Pre-Implementation Validation

- [x] Confirm visual reference file exists at `prompts/position-kanban-reference.png`.
- [x] Confirm interpretation rule from spec (directional reference, not pixel-perfect).
- [x] Confirm route path for position detail page in frontend router.
- [x] Confirm positions page button `Ver proceso` can pass position id via route.
- [x] Confirm runtime API paths (`/position/:id/interviewflow`, `/position/:id/candidates`).
- [x] Confirm update path and payload (`PUT /candidates/:id`, `applicationId`, `currentInterviewStep`).
- [x] If any mismatch appears, update spec first before coding.

## Phase 1 - Routing and Page Skeleton

- [x] Add/confirm route for position detail page with `:id` param.
- [x] Create page skeleton with:
  - back control,
  - title area,
  - board container.
- [x] Wire back control to positions list route.

Verification:

- [x] Navigating to route with valid id renders skeleton.
- [x] Back control returns to positions list.

## Phase 2 - Data Layer Integration

- [x] Add/extend service functions for:
  - interview flow by position id,
  - candidates by position id,
  - candidate stage update.
- [x] Normalize API data into UI-safe model:
  - ordered steps,
  - candidates grouped by current step.
- [x] Add loading and error states for both fetches.

Verification:

- [x] Title matches `positionName`.
- [x] Columns match interview steps.
- [x] Candidate cards render expected data.

## Phase 3 - Kanban Rendering

- [x] Render dynamic columns from interview steps.
- [x] Render candidate cards in matching columns.
- [x] Support empty column rendering.
- [x] Add score display (numeric fallback guaranteed).

Verification:

- [x] Correct initial placement for all candidates.
- [x] Empty phases remain visible.

## Phase 4 - Drag and Drop + Persistence

- [x] Implement drag start/over/drop interactions.
- [x] On drop, optimistically update UI state.
- [x] Persist change through update endpoint using correct candidate/application ids and target step id.
- [x] On failure:
  - revert or reconcile UI,
  - display user-visible error.

Verification:

- [x] Move between populated columns.
- [x] Move to empty column.
- [x] Refresh confirms persisted stage after success.
- [x] Failure path keeps UI consistent and informs user.

## Phase 5 - Responsive and A11y Pass

- [x] Mobile-first behavior: columns stack vertically on narrow widths.
- [x] Ensure title/back control remain usable in mobile layout.
- [x] Ensure non-DnD controls are keyboard accessible and focus visible.

Verification:

- [x] Usable layout at mobile viewport.
- [x] Keyboard navigation works for actionable controls.

## Phase 6 - Final Validation

- [x] Run targeted frontend tests/build.
- [x] Perform manual scenarios from spec.
- [x] Add Playwright visual regression tooling (`frontend/playwright.config.ts`, `frontend/e2e/visual/`, scripts in `frontend/package.json`). Procedure: `prompts/visual-regression-workflow.md`.
- [ ] Run visual regression loop contract from spec section 10 (requires backend + seed; see workflow doc).
- [ ] Confirm all scoped scenarios pass visual comparison at desktop and mobile viewports.
- [ ] If visual diff fails:
  - apply fix,
  - rerun screenshot + compare,
  - repeat until pass or `[!]` blocked by unresolved ambiguity.
- [ ] If visual updates are intentional:
  - request/record explicit approval,
  - update baseline artifacts accordingly.
- [x] Document any known gaps and follow-ups.

## Notes Log

- Backend route contract verified against existing code: `/position/:id/interviewflow` and `/position/:id/candidates`.
- Interview flow payload requires unwrap (`{ interviewFlow: { positionName, interviewFlow } }`) in frontend service.
- Visual regression: Playwright wired per `prompts/visual-regression-workflow.md`. Baseline PNGs are created with `npm run test:e2e:visual:update` in `frontend/` (commit baselines when approved).
