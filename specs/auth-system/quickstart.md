# Quickstart Guide: Evolution Todo App Auth System

## Prerequisites

- Python 3.10+ installed
- Node.js 18+ installed (for frontend)
- Access to Neon PostgreSQL database
- pip package manager

## Backend Setup

### 1. Environment Setup
```bash
# Create virtual environment
python -m venv auth-backend-env
source auth-backend-env/bin/activate  # On Windows: auth-backend-env\Scripts\activate

# Install dependencies
pip install fastapi sqlmodel alembic passlib[bcrypt] python-multipart psycopg2-binary uvicorn
```

### 2. Environment Variables
Create a `.env` file in the backend directory:
```env
DATABASE_URL=postgresql://username:password@ep-xxxx.us-east-1.aws.neon.tech/dbname?sslmode=require
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### 3. Initialize Alembic
```bash
alembic init alembic
```

### 4. Start Backend Server
```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

Backend will be available at:
- API: http://localhost:8000
- Documentation: http://localhost:8000/docs
- Health check: http://localhost:8000/api/v1/auth/health

## Frontend Setup

### 1. Environment Variables
Create a `.env.local` file in the frontend directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Start Frontend Server
```bash
npm run dev
# or
yarn dev
```

Frontend will be available at: http://localhost:3000

## API Endpoints

### Health Check
```
GET /api/v1/auth/health
```

### User Registration
```
POST /api/v1/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

### User Login
```
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

## Testing the System

### Test Health Check
```bash
curl -X GET http://localhost:8000/api/v1/auth/health
```

### Test Registration
```bash
curl -X POST http://localhost:8000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com", "password": "TestPass123!"}'
```

### Test Login
```bash
curl -X POST http://localhost:8000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com", "password": "TestPass123!"}'
```

## Troubleshooting

### Common Issues

1. **Connection Refused**: Ensure the backend server is running on port 8000
2. **CORS Errors**: Check that CORS is configured to allow http://localhost:3000
3. **Database Connection**: Verify the DATABASE_URL is correct and accessible
4. **Alembic Migration Errors**: Run `alembic upgrade head` to apply pending migrations

### Verifying Database Tables
Connect to your Neon PostgreSQL database and run:
```sql
SELECT * FROM users;
```

This should show the users table with appropriate columns after running migrations.