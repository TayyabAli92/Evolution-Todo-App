# Quickstart: Todo Application Development

**Feature**: 001-system-spec
**Date**: 2026-01-09

## Development Setup

### Prerequisites
- Node.js 18+ with npm/yarn
- Python 3.12+
- Git
- Docker (for local Neon PostgreSQL if needed)

### Initial Setup
1. Clone the repository
2. Navigate to the project root
3. Install backend dependencies: `cd backend && pip install -r requirements.txt`
4. Install frontend dependencies: `cd frontend && npm install`
5. Copy `.env.example` to `.env` and fill in required values

### Environment Variables
- `BETTER_AUTH_SECRET`: Secret key for JWT signing
- `DATABASE_URL`: Neon PostgreSQL connection string
- `NEXTAUTH_URL`: Application URL for Better Auth

## Architecture Overview

### Frontend Stack
- Next.js 16+ with App Router
- TypeScript
- React Server and Client Components
- Better Auth for authentication

### Backend Stack
- FastAPI
- SQLModel ORM
- Neon PostgreSQL
- Better Auth integration
- JWT-based authentication

### Key Patterns
- Monorepo with separate `frontend/` and `backend/` directories
- Specs in `specs/` as source of truth
- Authentication required for all non-public endpoints
- User-scoped data isolation

## Running Locally

### Backend
```bash
cd backend
uvicorn src.main:app --reload
```

### Frontend
```bash
cd frontend
npm run dev
```

## Agent-Based Development

### Available Agents
- `coordinator`: Project orchestration and SDD phases
- `frontend-developer`: Next.js frontend implementation
- `backend-architect`: FastAPI backend and database
- `api-security-validator`: Authentication and security implementation
- `test-runner`: Testing and validation

### Development Workflow
1. Write specifications in `specs/`
2. Generate plan with `/sp.plan`
3. Generate tasks with `/sp.tasks`
4. Execute implementation with agents
5. Validate with `/sp.analyze`

## Common Commands
- `/sp.specify`: Create feature specifications
- `/sp.plan`: Generate implementation plan
- `/sp.tasks`: Generate development tasks
- `/sp.adr`: Create architecture decision records
- `/sp.phr`: Create prompt history records
