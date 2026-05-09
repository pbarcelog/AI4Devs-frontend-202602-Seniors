# Position Kanban - Implementation Prompt

Use this prompt to implement the `position` page feature.

## Primary References (must read first)

1. Spec: `docs/specs/position-kanban.spec.md`
2. Plan: `docs/plans/position-kanban.plan.md`
3. Visual reference image: `prompts/position-kanban-reference.png`

If contract details conflict between code and spec, pause implementation, update spec/plan notes, and continue only after resolving the contract.
Throughout the process, if significant doubts are too risky or complex to solve autonomously, stop and ask the user for clarification before proceeding.

## Mission

Implement the internal content of the `position` page as a kanban board for one position:

- Title at top with back arrow/button to return to positions list.
- One column per interview phase from API.
- Candidate cards in the corresponding phase.
- Card shows candidate full name and average score.
- Drag and drop card between phases to update stage (with backend persistence).
- Mobile layout with vertical stacking and usable controls.

## Hard Constraints

- Keep current stack and patterns (CRA + React + Bootstrap). No new major framework/component ecosystem.
- Use backend route conventions in this repo (`/position/:id/...`) unless runtime verification proves otherwise.
- Keep state local by default (KISS).
- Keep API contract backward compatible and error-safe.

## Visual Reference Interpretation

Use the screenshot as directional UI guidance, not strict pixel-perfect output.

Mandatory from visual intent:

- Context title prominence.
- Left-aligned back action near title.
- Distinct column containers and card containers.
- Score visibility on each card.

Flexible:

- Exact typography, spacing units, exact shades, icon style.
- Score representation style (numeric + optional visual indicator).

When in conflict, prioritize:

1. Spec requirements,
2. Accessibility/responsiveness,
3. Existing project style consistency.

## Execution Order

Follow phases from `docs/plans/position-kanban.plan.md` in order (Phase 0 -> Phase 6), updating plan checkboxes as work progresses.
Treat the visual regression loop from spec section `10` as iterative execution mode during UI work, not just a final one-off check.

## Error Handling Expectations

- Loading state for interview flow and candidates.
- User-visible error state if read APIs fail.
- On failed drag/drop persistence:
  - revert (or reconcile) UI to consistent state,
  - show error feedback.

## Accessibility and UX Minimums

- Back button operable with keyboard.
- Focus-visible controls.
- Empty columns visible and usable.
- Mobile viewport remains readable and operable.

## Completion Criteria

Only finish when all applicable acceptance criteria in `docs/specs/position-kanban.spec.md` are satisfied and verified.
