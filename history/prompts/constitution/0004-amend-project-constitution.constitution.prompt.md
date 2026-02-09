---
id: 4
title: Amend Project Constitution to v1.0.0
stage: constitution
date: 2026-01-08
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: master
user: local
command: /sp.constitution
labels: ["constitution", "governance", "initialization"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
tests:
  - None
---

## Prompt

Project Name:
Hackathon Todo – Agentic Full-Stack Web App

Core Purpose:
Build a production-quality, multi-user Todo web application using a fully spec-driven, agentic development workflow. No manual coding. All work flows through Spec-Kit and Claude Code.

Architecture:
- Monorepo structure
- Frontend: Next.js 16+ (App Router)
- Backend: Python FastAPI
- ORM: SQLModel
- Database: Neon Serverless PostgreSQL
- Authentication: Better Auth (JWT-based)
- AI Governance: Claude Code with .claude/agents and .claude/skills
- Specification System: Spec-Kit Plus as source of truth

Development Law:
All development strictly follows:
Write Spec → Generate Plan → Break into Tasks → Implement via Claude Code
No phase skipping. No manual coding. No direct edits outside Claude execution.

Functional Scope:
The system must implement the following feature progression:

Basic Level:
- Add Task
- Delete Task
- Update Task
- View Task List
- Mark as Complete

Intermediate Level:
- Priorities & Categories
- Search & Filter
- Sort Tasks

Advanced Level:
- Recurring Tasks
- Due Dates & Time Reminders
- Intelligent behavior using Agentic Dev Stack

Security & Authentication Law:
- All users must authenticate using Better Auth
- Better Auth issues JWT tokens
- Every API request must include Authorization: Bearer <JWT>
- FastAPI verifies JWT using shared secret (BETTER_AUTH_SECRET)
- API filters all data by authenticated user
- Unauthorized requests return 401
- Task ownership is enforced on every operation

API Contract Law:
All endpoints remain stable:

GET    /api/{user_id}/tasks
POST   /api/{user_id}/tasks
GET    /api/{user_id}/tasks/{id}
PUT    /api/{user_id}/tasks/{id}
DELETE /api/{user_id}/tasks/{id}
PATCH  /api/{user_id}/tasks/{id}/complete

Frontend Rules:
- Built only in Next.js
- Responsive UI
- Uses JWT for API communication
- No direct DB access

Backend Rules:
- FastAPI only
- SQLModel only
- JWT verification middleware mandatory
- No unauthenticated route access

Data Law:
- Neon PostgreSQL is the only database
- All task data is persistent
- All queries are user-scoped

Governance:
- .claude/agents control execution
- .claude/ski

## Response snapshot

I have updated the project constitution at `.specify/memory/constitution.md` to version 1.0.0. The update codifies the development laws, architecture, functional scope, and security requirements provided. I also included a Sync Impact Report and verified alignment with dependent templates.

## Outcome

- ✅ Impact: Established foundational governance and development rules for the project.
- 🧪 Tests: No automated tests run for documentation update.
- 📁 Files: Updated `.specify/memory/constitution.md`.
- 🔁 Next prompts: Proceed to `/sp.specify` for the first feature.
- 🧠 Reflection: The monorepo structure and strict authentication laws are clearly defined.

## Evaluation notes (flywheel)

- Failure modes observed: None.
- Graders run and results (PASS/FAIL): N/A.
- Prompt variant (if applicable): N/A.
- Next experiment (smallest change to try): N/A.
