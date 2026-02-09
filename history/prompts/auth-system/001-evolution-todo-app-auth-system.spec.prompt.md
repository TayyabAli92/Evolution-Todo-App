---
id: "001"
title: "Evolution Todo App Auth System"
stage: "spec"
date_iso: "2026-01-20"
surface: "agent"
model: "claude-opus-4-5-20251101"
feature: "auth-system"
branch: "004-auth-system"
user: "user"
command: "/sp.specify Evolution Todo App – Auth System (Login & Signup)"
labels: ["auth", "specification", "user-stories", "requirements"]
spec: "specs/auth-system/spec.md"
ticket: null
adr: null
pr: null
---

# Evolution Todo App Auth System

## Files Modified/Added
 - specs/auth-system/spec.md
 - specs/auth-system/checklists/requirements.md

## Tests Added/Ran
 - None yet - specification phase

## Prompt Text
```
Evolution Todo App – Auth System (Login & Signup)

objective:
Implement a fully working, production-grade authentication system with ZERO errors using a spec-driven approach. Login, signup, Neon PostgreSQL schema, migrations, testing, and backend runtime verification must ALL be completed.

constraints:
- No assumptions
- No skipped steps
- No partial implementations
- Everything must be implemented and verified
- If any error exists, it must be fixed before proceeding

tech_stack:
  frontend:
    framework: Next.js (App Router)
    language: TypeScript
    api_client: fetch or axios (consistent)
    url: http://localhost:3000

  backend:
    framework: FastAPI
    language: Python 3.10+
    orm: SQLAlchemy or SQLModel
    migrations: Alembic
    url: http://localhost:8000

  database:
    provider: Neon PostgreSQL
    connection: DATABASE_URL (.env)

database_spec:
  table: users
  columns:
    - id: UUID (primary key)
    - email: string (unique, indexed, not null)
    - hashed_password: string (not null)
    - is_active: boolean (default true)
    - created_at: timestamp
  rules:
    - Tables MUST be created using Alembic migrations only
    - No manual SQL table creation allowed
    - Schema must be verified inside Neon dashboard

migrations:
  required:
    - Initial Alembic setup
    - Users table migration
  verification:
    - Migration files shown
    - Migration commands shown
    - Table existence confirmed in Neon

backend_spec:
  base_path: /api/v1/auth
  endpoints:
    - POST /register
    - POST /login
    - GET /health

  register_flow:
    - Validate email and password
    - Hash password using bcrypt/passlib
    - Insert user into Neon DB
    - Reject duplicate emails
    - Return success response

  login_flow:
    - Verify email exists
    - Verify password hash
    - Reject invalid credentials
    - Return successful auth response

  cors:
    allow_origins:
      - http://localhost:3000
    allow_methods: ["*"]
    allow_headers: ["*"]
    allow_credentials: true

backend_structure:
  enforced_structure:
    backend/
      ├── main.py
      ├── db/
      │   ├── session.py
      │   └── base.py
      ├── models/
      │   └── user.py
      ├── schemas/
      │   └── auth.py
      ├── routers/
      │   └── auth.py
      ├── core/
      │   └── security.py
      ├── alembic/
      └── .env
  rule:
    - No single-file backend allowed

frontend_spec:
  pages:
    - /auth/register
    - /auth/login

  env:
    NEXT_PUBLIC_API_URL=http://localhost:8000

  signup_flow:
    - Form submit
    - POST /api/v1/auth/register
    - Handle success and error states

  login_flow:
    - Form submit
    - POST /api/v1/auth/login
    - Handle invalid credentials

  rules:
    - No Next.js proxy routes
    - Frontend must call backend directly

testing_spec:
  backend_tests:
    - Test register endpoint
    - Test login endpoint
    - Verify user inserted into Neon
    - Verify password is hashed
    - Verify duplicate email is rejected

  tools:
    - curl OR httpie OR FastAPI TestClient

error_guarantee:
  must_pass:
    - No ERR_CONNECTION_REFUSED
    - No CORS errors
    - No fetch/axios failures
    - No missing routes
    - No missing migrations
    - No frontend build errors
    - No backend runtime errors

final_backend_run:
  mandatory:
    - After ALL work is completed, run backend using:
      python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
    - Verify:
      - http://localhost:8000/health
      - http://localhost:8000/docs
    - Final output must clearly state:
      "Backend is running successfully on http://localhost:8000"

delivery:
  must_include:
    - Complete backend code
    - Complete frontend auth code
    - Alembic migration files
    - Commands to run migrations
    - Commands to run backend
    - Verification checklist
```

## Response Summary
Created a comprehensive specification for the Evolution Todo App authentication system, including user stories for registration, login, and health check functionality. Defined functional requirements, key entities, and success criteria in a technology-agnostic manner. The specification covers all essential aspects of the authentication system while maintaining focus on user value and business needs.

## Outcome
Successfully created a detailed specification document at `specs/auth-system/spec.md` with user scenarios, functional requirements, and success criteria. Also created a quality checklist to ensure the specification meets all necessary standards before moving to the planning phase.

## Evaluation
The specification is complete, well-structured, and ready for the planning phase. It follows the template requirements and captures all essential aspects of the authentication system without leaking implementation details.