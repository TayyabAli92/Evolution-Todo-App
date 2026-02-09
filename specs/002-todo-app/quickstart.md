# Quickstart Guide: Todo App

## Prerequisites
- Node.js 18+ for frontend
- Python 3.9+ for backend
- PostgreSQL or Neon database
- Docker (optional, for containerization)

## Setup Instructions

### Backend Setup
1. Navigate to backend directory: `cd backend`
2. Create virtual environment: `python -m venv .venv`
3. Activate virtual environment:
   - Windows: `.venv\Scripts\activate`
   - Unix/Mac: `source .venv/bin/activate`
4. Install dependencies: `pip install -r requirements.txt`
5. Create `.env` file with database credentials:
   ```
   DATABASE_URL=postgresql://user:password@host:port/database_name
   SECRET_KEY=your_secret_key_here
   ```
6. Initialize database: `python init_db.py`
7. Start backend: `uvicorn src.main:app --reload`

### Frontend Setup
1. Navigate to frontend directory: `cd frontend`
2. Install dependencies: `npm install` or `yarn install`
3. Create `.env.local` file with backend URL:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:8000
   ```
4. Start frontend: `npm run dev` or `yarn dev`

## API Usage Examples

### Authentication
```bash
# Register a new user
curl -X POST http://localhost:8000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"securepassword"}'

# Login
curl -X POST http://localhost:8000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"securepassword"}'
```

### Task Operations
```bash
# Create a task (use token from login response)
TOKEN="your_jwt_token_here"
curl -X POST http://localhost:8000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"title":"Sample task","description":"Task description","priority":"medium"}'

# Get all tasks
curl -X GET http://localhost:8000/api/v1/tasks \
  -H "Authorization: Bearer $TOKEN"

# Update a task
curl -X PUT http://localhost:8000/api/v1/tasks/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"completed":true}'
```

## Troubleshooting
- If you get database connection errors, verify your `.env` file contains correct database credentials
- If authentication fails, ensure JWT secret is configured consistently between backend and frontend
- For CORS issues, check that frontend and backend are properly configured to communicate