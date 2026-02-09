# Quickstart Guide: Todo App Critical Fixes

## Prerequisites
- Node.js 18+ for Next.js frontend
- Python 3.9+ for FastAPI backend
- PostgreSQL compatible database (Neon DB)
- Docker (optional, for containerized setup)

## Environment Setup
1. Clone the repository
2. Install backend dependencies: `pip install -r backend/requirements.txt`
3. Install frontend dependencies: `npm install` in frontend directory
4. Set up environment variables:
   - `DATABASE_URL`: Neon PostgreSQL connection string
   - `JWT_SECRET`: Secret for JWT token signing
   - `NEXT_PUBLIC_API_URL`: Base URL for API calls

## Running the Application
1. Start the backend: `uvicorn backend.main:app --reload`
2. Start the frontend: `npm run dev` in frontend directory
3. Access the application at `http://localhost:3000`

## Key Directories
- `backend/src/`: FastAPI backend code
- `frontend/src/`: Next.js frontend code
- `backend/src/models/`: SQLModel database models
- `backend/src/api/`: API route definitions
- `frontend/src/lib/`: API client and utility functions
- `frontend/src/components/`: React components
- `frontend/src/app/`: Next.js App Router pages

## Testing
- Backend tests: `pytest backend/tests/`
- Frontend tests: `npm run test` in frontend directory