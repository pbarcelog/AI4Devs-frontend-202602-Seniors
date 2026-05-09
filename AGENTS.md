# AGENTS.md

This file defines repo-wide agent defaults. Keep it concise; implementation checklists belong in `.cursor/rules` and `.cursor/skills`.

## Project Snapshot

- Monorepo:
  - `frontend/`: CRA React 18 + React Router + Bootstrap (mixed JS/TS codebase).
  - `backend/`: Express + TypeScript + Prisma + Jest.
- Database: PostgreSQL via Prisma (`backend/prisma/schema.prisma`).
- Local defaults:
  - frontend: `http://localhost:3000`
  - backend: `http://localhost:3010`

## Architecture Boundaries

- Backend layering:
  - `routes` -> `presentation/controllers` -> `application/services` -> `domain/models`
- Preserve existing boundary direction unless explicitly refactoring.
- When business behavior changes, verify Prisma relation impact and API payload compatibility.

## Runbook (Quick)

- Install:
  - `cd frontend && npm install`
  - `cd ../backend && npm install`
- Frontend: `npm start`, `npm test`, `npm run build`
- Backend: `npm run dev`, `npm test`, `npm run build`
- DB (when needed):
  - `docker-compose up -d`
  - `cd backend && npm run prisma:generate`
  - `npx prisma migrate dev`

## Engineering Principles

- DRY and SOLID as practical heuristics, not dogma.
- Clarity over cleverness; optimize for maintainability.
- Prefer small, reviewable, test-backed changes.
- KISS first for frontend UX:
  - avoid unnecessary animation and visual complexity,
  - avoid over-componentization when a simple structure is clearer,
  - keep state local by default and promote to global only with clear cross-feature need.

## Cross-Cutting Policies

- **Performance:** prioritize user-visible impact; apply lazy loading, image optimization, and CWV checks where meaningful.
- **Responsive UI:** mobile-first by default; media queries for layout, container queries for reusable component internals.
- **Accessibility:** WCAG 2.2 AA baseline; semantic HTML first, keyboard/focus support required.
- **Security:** HTTPS/header baseline, strict server-side validation, no client secrets, OWASP-aware frontend checks.
- **Stack consistency:** default to current stack and patterns; introducing new major platforms/components requires explicit written justification.

Detailed policy and implementation guardrails live in:

- `.cursor/rules/frontend-performance.mdc`
- `.cursor/rules/frontend-styling.mdc`
- `.cursor/rules/frontend-a11y.mdc`
- `.cursor/rules/security.mdc`
- `.cursor/rules/core.mdc`

## Operational Skills

Use skills for repeatable multi-step workflows:

- `.cursor/skills/frontend-performance-audit/SKILL.md`
- `.cursor/skills/web-security-review/SKILL.md`
- `.cursor/skills/dependency-risk-triage/SKILL.md`
- `.cursor/skills/accessibility-audit/SKILL.md`

## Agent Guardrails

- Respect backend layering and existing architectural patterns.
- Keep API contracts backward compatible unless explicitly requested.
- Never commit secrets/credentials or expose sensitive runtime values in frontend bundles (`REACT_APP_*` are public).
- Avoid destructive git operations unless explicitly requested.
- Document frontend/backend contract changes together.

## Testing Expectations

- Backend changes: update service/controller tests (happy paths + error paths).
- Frontend changes: add/update component/service tests for non-trivial behavior.
- Before handoff: run targeted checks for touched areas (tests/build/type checks as applicable).
