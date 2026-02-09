# Quickstart Guide: Todo Application Development

**Feature**: Todo Application Recovery
**Created**: 2026-01-09

## Prerequisites

- Node.js 18+ (for frontend)
- Python 3.9+ (for backend)
- PostgreSQL-compatible database (Neon recommended)
- Git
- Docker (optional, for containerized deployment)

## Environment Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd Evolution-Todo-App
```

### 2. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

### 3. Frontend Setup
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install
```

### 4. Environment Variables
Copy the example environment files and configure your settings:

**Backend (.env)**:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/todo_app"
SECRET_KEY="your-super-secret-key-here"
ALGORITHM="HS256"
ACCESS_TOKEN_EXPIRE_MINUTES=30
REFRESH_TOKEN_EXPIRE_DAYS=7
```

**Frontend (.env.local)**:
```env
NEXT_PUBLIC_API_URL="http://localhost:8000"
NEXT_PUBLIC_BETTER_AUTH_URL="http://localhost:8000"
```

## Running the Application

### 1. Start the Backend
```bash
cd backend
source .venv/bin/activate  # Activate virtual environment
uvicorn src.main:app --reload --port 8000
```

### 2. Start the Frontend
```bash
cd frontend
npm run dev
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- Backend Docs: http://localhost:8000/docs

## Database Setup

### 1. Initialize Database
```bash
# From backend directory
cd backend
source .venv/bin/activate
python -c "from src.db.database import engine, Base; Base.metadata.create_all(bind=engine)"
```

### 2. Run Migrations (if migration system is implemented)
```bash
# Example using Alembic (to be implemented)
alembic upgrade head
```

## Key Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Todo Management
- `GET /api/todos` - Get user's todos
- `POST /api/todos` - Create new todo
- `GET /api/todos/{id}` - Get specific todo
- `PUT /api/todos/{id}` - Update todo
- `DELETE /api/todos/{id}` - Delete todo

### Category Management
- `GET /api/categories` - Get user's categories
- `POST /api/categories` - Create new category
- `PUT /api/categories/{id}` - Update category
- `DELETE /api/categories/{id}` - Delete category

## Development Commands

### Backend
```bash
# Run backend tests
pytest tests/

# Format code
black src/

# Check linting
flake8 src/
```

### Frontend
```bash
# Run frontend tests
npm run test

# Build for production
npm run build

# Format code
npm run format

# Check linting
npm run lint
```

## Troubleshooting

### Common Issues
1. **Database Connection**: Ensure PostgreSQL is running and credentials are correct
2. **Port Conflicts**: Check if ports 8000 (backend) and 3000 (frontend) are available
3. **Dependency Issues**: Reinstall dependencies if experiencing import errors
4. **Authentication**: Ensure JWT secret keys are properly configured

### Reset Development
```bash
# Clean backend
cd backend
rm -rf .venv
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

# Clean frontend
cd frontend
rm -rf node_modules
npm install
```