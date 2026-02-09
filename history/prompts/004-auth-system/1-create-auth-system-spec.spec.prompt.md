---
id: 1
title: "Create Auth System Spec"
stage: spec
date_iso: 2026-01-19
surface: agent
model: claude-opus-4-5-20251101
feature: auth-system
branch: 004-auth-system
user: Claude
command: "/sp.specify Evolution Todo App – Auth System (Login & Signup)"
labels: ["authentication", "specification", "todo-app"]
spec: "specs/004-auth-system/spec.md"
ticket: null
adr: null
pr: null
files_yaml:
  - "specs/004-auth-system/spec.md"
  - "specs/004-auth-system/checklists/requirements.md"
  - "history/prompts/004-auth-system/1-create-auth-system-spec.spec.prompt.md"
tests_yaml: []
---

# Create Auth System Spec

## User Input
```
You are a senior Staff-Level Full-Stack Engineer.
You must work strictly according to the specifications below.
NO assumptions. NO skipped tasks. NO partial implementation.

PROJECT NAME:
Evolution Todo App – Auth System (Login & Signup)

GOAL:
Implement a 100% working authentication system with:
- Login
- Signup
- Neon PostgreSQL database
- Proper schema
- Migrations
- API testing
- Zero runtime, build, or network errors

This must be DONE END-TO-END.

────────────────────────────────
SECTION 1 — TECH STACK (FIXED)
────────────────────────────────
Frontend:
- Next.js (App Router)
- TypeScript
- Fetch or Axios (consistent usage)
- Runs on http://localhost:3000

Backend:
- FastAPI
- Python 3.10+
- SQLAlchemy (or SQLModel)
- Alembic for migrations
- Runs on http://localhost:8000

Database:
- Neon PostgreSQL
- Connection via DATABASE_URL (.env)

────────────v1/auth

2. Endpoints:
   - POST /register
   - POST /login

3. Register logic:
   - Validate email & password
   - Hash password (bcrypt or passlib)
   - Insert user into Neon DB
   - Return success response

4. Login logic:
   - Verify email exists
   - Verify password hash
   - Return auth success (token or session)

5. Proper error handling:
   - Duplicate email
   - Invalid credentials
   - Validation errors

6. CORS:
   - Allow http://localhost:3000
   - allow_methods = ["*"]
   - allow_headers = ["*"]
   - allow_credentials = true

7. Health check endpoint:
   - GET /health

────────────────────────────────
SECTION 4 — BACKEND STRUCTURE (STRICT)
────────────────────────────────
You MUST use a clean structure, for example:

backend/
 ├── main.py
 ├── db/
 │    ├── session.py
 │    ├── base.py
 ├── models/
 │    └── user.py
 ├── ──────────────────────────
AFTER all implementation, migrations, and tests are completed:

1. Run the backend server using the EXACT command:
   python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload

2. Confirm backend is running by:
   - Opening http://localhost:8000/health
   - Opening http://localhost:8000/docs

3. State clearly in the final response:
   "Backend is running successfully on http://localhost:8000"

This step is REQUIRED and cannot be skipped.

────────────────────────────────
SECTION 9 — DELIVERY FORMAT
────────────────────────────────
You MUST deliver:

1. Full backend code (all files)
2. Full frontend auth-related code
3. Migration files
4. Commands to run everything
5. Verification steps

RULES:
- Do NOT skip ANY section
- Do NOT stop halfway
- Do NOT say "you can"
- You MUST implement every
```

## Response Summary
Created a comprehensive specification for the Evolution Todo App authentication system, including user stories for registration, login, and session management. Defined functional requirements and success criteria while maintaining technology-agnostic language. Created the feature branch 004-auth-system and validated the spec with a quality checklist.