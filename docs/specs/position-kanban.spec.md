# Position Kanban Feature Spec

## 1) Goal

Build the `position` page UI to visualize and manage candidates of one position in a kanban board, where columns represent interview phases and candidate cards can be dragged across phases.

## 2) Scope

In scope:

- Position detail page content (internal page body only; shared layout/header/footer are assumed existing).
- Fetch and render position interview flow.
- Fetch and render candidates by current interview phase.
- Drag and drop candidate cards across phase columns.
- Persist candidate phase update through API.
- Mobile-friendly layout (stacked columns).

Out of scope:

- Rebuilding shared app shell.
- Redesigning existing positions list page beyond navigation link wiring.
- Backend changes unless strictly required by contract mismatch.

## 2.1) Visual Reference

- Reference image path: `prompts/position-kanban-reference.png`
- Interpretation rule:
  - Use as directional UI guidance, not strict pixel-perfect replication.
  - Prioritize functional requirements, accessibility, and responsiveness when trade-offs appear.

## 3) Source of Truth and Contract Assumptions

Per repository backend conventions, endpoints are assumed under `/position/:id/...` (not `/positions/:id/...`).

### Read APIs

- `GET /position/:id/interviewflow`
  - Returns `positionName` and `interviewFlow.interviewSteps[]`.
- `GET /position/:id/candidates`
  - Returns candidates with:
    - `fullName`
    - `currentInterviewStep`
    - `averageScore`
    - (if available) ids needed for updates (`id`, `applicationId`)

### Update API

- Candidate phase update is expected to be done through the existing backend update route:
  - `PUT /candidates/:id`
  - body includes `applicationId` and `currentInterviewStep` (step id).

If runtime verification shows differences, update this spec before implementing related code.

## 4) Functional Requirements

1. Display position title at top.
2. Display a back arrow/button left to title to return to positions list.
3. Render one column per interview phase from API, ordered by `orderIndex` (stable deterministic fallback if ties).
4. Render each candidate card in its current phase column.
5. Candidate card shows:
  - full name
  - average score (visual representation allowed, numeric fallback required)
6. Dragging a candidate to another phase updates local UI and persists server-side.
7. On failed persistence, UI must show error and revert (or clearly mark unsynced state).
8. Mobile layout should stack columns vertically at narrow widths.

## 5) UX and Interaction Requirements

- Back control is always visible near title.
- DnD should provide clear drop targets.
- Empty columns remain visible and usable.
- Loading and error states are visible for both flow and candidates.
- Keyboard accessibility should be preserved for non-DnD controls.
- Visual hierarchy should remain consistent with reference intent:
  - position title as primary heading,
  - back navigation clearly associated with title area,
  - columns and cards clearly separated.

## 6) Technical Constraints

- Use current stack and patterns in repo (CRA + React + Bootstrap; no new major framework/component ecosystem).
- Keep implementation aligned with current routing and service architecture.
- Keep state as local as practical (KISS).

## 7) Acceptance Criteria

- Clicking `Ver proceso` from positions page opens the corresponding `position` route with correct id.
- Title and back navigation are displayed and functional.
- Number of columns equals number of interview steps from API.
- Candidates appear under the correct initial phase.
- Drag-and-drop across columns updates UI and calls update endpoint.
- Reload after successful move reflects persisted stage.
- API failure on move is handled with user feedback and consistent UI state.
- Mobile view presents readable vertical flow.

## 8) Test Scenarios (Manual)

1. Open one known position with 3+ steps and multiple candidates.
2. Move candidate from first to second column.
3. Refresh page and verify updated phase persists.
4. Move candidate to empty column.
5. Force/update error (offline or mocked fail) and verify error handling.
6. Check narrow viewport/mobile layout readability.

## 9) Risks and Notes

- Backend payload may include duplicated/legacy fields or naming drift.
- Some candidates may have missing scores (must render safe fallback).
- `orderIndex` ties should not cause unstable ordering.

## 10) Visual Regression Loop Contract

This feature uses an iterative visual loop with Playwright-style screenshots and baseline comparison.

### Scenarios to capture

- `position-kanban-default`: loaded board with at least 3 columns and candidates.
- `position-kanban-after-move`: board after moving one candidate to a different phase.
- `position-kanban-empty-column`: board state with at least one empty phase column.

### Viewports

- Desktop: `1366x768`
- Mobile: `390x844`

### Baseline and outputs

- Baseline screenshots path: `prompts/baselines/position-kanban/`
- Current run screenshots path: `prompts/runs/position-kanban/`
- Diff outputs path: `prompts/diffs/position-kanban/`

### Diff policy

- Target: no meaningful visual regressions in structure, hierarchy, spacing, or control visibility.
- Allowed minor variance:
  - anti-aliasing/font rendering noise,
  - tiny sub-pixel differences.
- Fail condition:
  - differences that alter layout structure, text readability, control visibility, or column/card hierarchy.

### Iteration policy

- If diff fails, adjust implementation and rerun capture + compare.
- Repeat until pass, or stop and ask for clarification when conflict/risk is too high.

### Baseline update policy

- Update baseline only when visual changes are intentional and explicitly approved.

### Operational procedure

- Step-by-step commands and env vars: `prompts/visual-regression-workflow.md`.