# Project Skills (Scaffold)

Use this folder for repeatable multi-step workflows that deserve stronger structure than one-off commands.

When to create a skill:

- The same process is repeated often (for example weekly or more).
- The process has branching logic or strict validation steps.
- Team members benefit from a single shared procedure.

Suggested first skills:

- `backend-prisma-change/`: Safe Prisma schema + migration + service update flow.
- `frontend-backend-contract-change/`: Coordinate API and UI changes with compatibility checks.
- `ci-fix-loop/`: Fast triage and fix flow for test/lint/build failures.

Minimal skill structure:

- `SKILL.md` with:
  - purpose,
  - inputs,
  - exact steps,
  - validation checklist,
  - rollback notes.
