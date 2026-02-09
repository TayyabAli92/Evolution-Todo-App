# Architecture Specification — Hackathon Todo

## Monorepo layout

```text
hackathon-todo/
├── frontend/                # Next.js App Router
├── backend/                 # FastAPI + SQLModel
├── specs/                   # Specifications (source of truth)
└── history/                 # PHRs + ADRs
```

## Frontend architecture (Next.js)
- Next.js App Router, `frontend/src/app/*`
- Route protection via Middleware for optimistic redirects
- Authoritative auth checks in server components/route handlers
- Backend calls include `Authorization: Bearer <JWT>` (recommended via server-side proxy)

## Backend architecture (FastAPI)
- FastAPI app entrypoint: `backend/src/main.py`
- API routers under `backend/src/api/*`
- Security dependencies under `backend/src/security/*`
- Business logic under `backend/src/services/*`
- SQLModel models under `backend/src/models/*`

## Database architecture (Neon + SQLModel)
- Neon Serverless PostgreSQL is the only persistence layer
- SQLModel is used for schemas and ORM
- All queries are scoped by `user_id` derived from JWT claims

## Authentication flow (Better Auth + JWT)
- Better Auth issues JWTs
- Every API request must include `Authorization: Bearer <JWT>`
- FastAPI verifies JWT using `BETTER_AUTH_SECRET`
- `user_id` is derived from token claims; all data access is per-user

## How agents and skills cooperate across layers
- Coordinator orchestrates SDD phases and cross-artifact integrity
- Frontend Builder implements Next.js UI and client/server auth flows
- Backend Security Enforcer implements FastAPI, SQLModel, Neon, and JWT enforcement
- API Security Validator validates auth requirements and 401/403 behavior
