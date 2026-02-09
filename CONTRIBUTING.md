# Contributing to Todo Application

## Development Setup

### Backend Setup
1. Navigate to the `backend` directory
2. Create a virtual environment: `python -m venv .venv`
3. Activate the virtual environment:
   - On Windows: `.venv\Scripts\activate`
   - On macOS/Linux: `source .venv/bin/activate`
4. Install dependencies: `pip install -r requirements.txt`
5. Create a `.env` file with the required environment variables

### Frontend Setup
1. Navigate to the `frontend` directory
2. Install dependencies: `npm install`
3. Create a `.env.local` file with the required environment variables

## Environment Variables

### Backend (.env)
```
DATABASE_URL=sqlite:///./todo_app.db
SECRET_KEY=your-super-secret-key-change-this-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
REFRESH_TOKEN_EXPIRE_DAYS=7
DEBUG=True
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:8000
```

## Running the Application

### Backend
```bash
cd backend
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
uvicorn src.main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
npm run dev
```

## Project Structure

- `backend/src/` - Backend application code (FastAPI, SQLModel)
- `frontend/src/` - Frontend application code (Next.js, React)
- `specs/` - Feature specifications and plans
- `history/` - Development history and prompts

## Tech Stack

- **Backend**: Python, FastAPI, SQLModel, PostgreSQL
- **Frontend**: Next.js 14+, React, TypeScript, Tailwind CSS
- **Authentication**: JWT-based authentication
- **Database**: Neon PostgreSQL