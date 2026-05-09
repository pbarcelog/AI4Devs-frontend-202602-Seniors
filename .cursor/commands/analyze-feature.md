---
description: Analyze requested feature before coding
---

Analyze this request in the context of this repository before implementing.

Checklist:
1. Identify impacted files in `frontend` and/or `backend`.
2. Map the architecture path the change should follow.
   - Backend: `routes -> controllers -> services -> domain/models`.
3. If data model is involved, inspect `backend/prisma/schema.prisma` and list affected entities/relations.
4. Identify API contract impact (request/response, route path, status codes).
5. Identify test impact and list tests to add/update.
6. Provide a concise implementation plan with risks and rollback considerations.
