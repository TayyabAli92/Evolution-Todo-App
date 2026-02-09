# Hackathon Todo — Agentic Full-Stack Web App

Production-quality, multi-user Todo web application built via Spec-Driven Development (SDD) with Claude + Spec-Kit.

## Repository Layout

- `frontend/` — Next.js App Router application
- `backend/` — FastAPI application
- `specs/` — Source-of-truth specifications

## Environment

Copy `.env.example` to `.env` and fill values.

Required:
- `DATABASE_URL` (Neon pooled connection string)
- `BETTER_AUTH_SECRET`

## Run Backend (local)

```bash
cd backend
.venv/Scripts/python -m pip install -r requirements.txt
.venv/Scripts/python -m uvicorn src.main:app --reload --port 8000
```

## Run Frontend (local)

```bash
cd frontend
npm install
npm run dev
```
"# Evolution-Todo-App" 
