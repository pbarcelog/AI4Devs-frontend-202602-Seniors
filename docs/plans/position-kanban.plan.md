# Position Kanban Implementation Plan

Reference spec: `docs/specs/position-kanban.spec.md`

## Status Legend

- `[ ]` pending
- `[-]` in progress
- `[x]` done
- `[!]` blocked

## Phase 0 - Pre-Implementation Validation

- [ ] Confirm visual reference file exists at `prompts/position-kanban-reference.png`.
- [ ] Confirm interpretation rule from spec (directional reference, not pixel-perfect).
- [ ] Confirm route path for position detail page in frontend router.
- [ ] Confirm positions page button `Ver proceso` can pass position id via route.
- [ ] Confirm runtime API paths (`/position/:id/interviewflow`, `/position/:id/candidates`).
- [ ] Confirm update path and payload (`PUT /candidates/:id`, `applicationId`, `currentInterviewStep`).
- [ ] If any mismatch appears, update spec first before coding.

## Phase 1 - Routing and Page Skeleton

- [ ] Add/confirm route for position detail page with `:id` param.
- [ ] Create page skeleton with:
  - back control,
  - title area,
  - board container.
- [ ] Wire back control to positions list route.

Verification:

- [ ] Navigating to route with valid id renders skeleton.
- [ ] Back control returns to positions list.

## Phase 2 - Data Layer Integration

- [ ] Add/extend service functions for:
  - interview flow by position id,
  - candidates by position id,
  - candidate stage update.
- [ ] Normalize API data into UI-safe model:
  - ordered steps,
  - candidates grouped by current step.
- [ ] Add loading and error states for both fetches.

Verification:

- [ ] Title matches `positionName`.
- [ ] Columns match interview steps.
- [ ] Candidate cards render expected data.

## Phase 3 - Kanban Rendering

- [ ] Render dynamic columns from interview steps.
- [ ] Render candidate cards in matching columns.
- [ ] Support empty column rendering.
- [ ] Add score display (numeric fallback guaranteed).

Verification:

- [ ] Correct initial placement for all candidates.
- [ ] Empty phases remain visible.

## Phase 4 - Drag and Drop + Persistence

- [ ] Implement drag start/over/drop interactions.
- [ ] On drop, optimistically update UI state.
- [ ] Persist change through update endpoint using correct candidate/application ids and target step id.
- [ ] On failure:
  - revert or reconcile UI,
  - display user-visible error.

Verification:

- [ ] Move between populated columns.
- [ ] Move to empty column.
- [ ] Refresh confirms persisted stage after success.
- [ ] Failure path keeps UI consistent and informs user.

## Phase 5 - Responsive and A11y Pass

- [ ] Mobile-first behavior: columns stack vertically on narrow widths.
- [ ] Ensure title/back control remain usable in mobile layout.
- [ ] Ensure non-DnD controls are keyboard accessible and focus visible.

Verification:

- [ ] Usable layout at mobile viewport.
- [ ] Keyboard navigation works for actionable controls.

## Phase 6 - Final Validation

- [ ] Run targeted frontend tests/build.
- [ ] Perform manual scenarios from spec.
- [ ] Run visual regression loop contract from spec section 10.
- [ ] Confirm all scoped scenarios pass visual comparison at desktop and mobile viewports.
- [ ] If visual diff fails:
  - apply fix,
  - rerun screenshot + compare,
  - repeat until pass or `[!]` blocked by unresolved ambiguity.
- [ ] If visual updates are intentional:
  - request/record explicit approval,
  - update baseline artifacts accordingly.
- [ ] Document any known gaps and follow-ups.

## Notes Log

- Use this section during implementation to record contract clarifications and decisions.
