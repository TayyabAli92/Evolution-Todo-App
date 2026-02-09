# Research: Hackathon Todo — Master Execution Plan

**Feature**: 001-system-spec
**Date**: 2026-01-08

## Decisions (resolved)

### D1 — Monorepo execution shape
**Decision**: Use a simple monorepo with two apps (`frontend/`, `backend/`) plus `specs/` as the source of truth.

**Rationale**: Matches constitution and keeps separation of concerns. Avoids premature shared-package complexity.

**Alternatives considered**:
- Multi-app + shared packages: adds coordination overhead early.
- Single app: violates architecture constraints.

---

### D2 — Next.js route protection approach
**Decision**: Use optimistic route protection via Next.js Middleware for redirect UX, and enforce protection at the page/route handler level as the authoritative check.

**Rationale**: Next.js recommends using middleware for lightweight checks and doing strict checks in the route/page.

**Alternatives considered**:
- Client-only protection: flashes protected UI and is less secure.
- Middleware-only protection: insufficient for strict enforcement.

**Verified references**:
- Next.js App Router auth guide (middleware route protection patterns)

---

### D3 — Better Auth session access pattern (frontend)
**Decision**: In server components / server actions, use Better Auth session retrieval via `auth.api.getSession({ headers: await headers() })`.

**Rationale**: Verified Better Auth integration pattern for Next.js App Router.

**Alternatives considered**:
- Client-side only session retrieval: adds hydration complexity and weaker UX.

---

### D4 — Backend auth enforcement pattern (FastAPI)
**Decision**: Use FastAPI dependency injection to extract bearer token and validate authentication; on failure return 401 with `WWW-Authenticate: Bearer`.

**Rationale**: Matches FastAPI security docs; ensures consistent 401 behavior.

**Alternatives considered**:
- Ad-hoc header parsing per route: error-prone and inconsistent.

---

### D5 — JWT verification strategy
**Decision**: Verify JWT signatures using a shared secret (`BETTER_AUTH_SECRET`) and validate required claims (subject/user id). Token must be supplied via `Authorization: Bearer <JWT>` when calling the backend.

**Rationale**: Constitution mandates bearer-token auth and shared-secret verification.

**Alternatives considered**:
- Cookie-only sessions between frontend and backend: violates API Contract Law.
- Storing JWT in localStorage for browser direct calls: avoid due to XSS risk.

**Implementation note (still within architecture)**:
- Prefer a Next.js “BFF” proxy layer (Route Handlers) that reads Better Auth session/cookie server-side and forwards requests to backend with `Authorization` header.

---

### D6 — SQLModel relationship patterns
**Decision**: Use SQLModel models with explicit foreign keys and `Relationship` for linking Task → Category (optional) and Task → User (via user_id string).

**Rationale**: Verified SQLModel relationship patterns.

---

## Open Questions

None blocking for Phase 2 task generation. (Some schema details will be finalized when `specs/database/schema.md` is fully specified.)
