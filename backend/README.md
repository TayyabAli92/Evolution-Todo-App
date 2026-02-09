# Hackathon Todo API

## Project Overview

A FastAPI-based todo application with Neon PostgreSQL database integration, featuring JWT-based authentication, secure password hashing, and complete CRUD operations for user task management with enforced data isolation. The system migrates from local storage to Neon Serverless PostgreSQL with automatic table creation and connection pooling.

## Features

- **User Authentication**: Secure JWT-based authentication with password hashing
- **Task Management**: Complete CRUD operations for todo items
- **Data Isolation**: Users can only access their own tasks
- **Filtering**: Tasks can be filtered by completion status and priority
- **Secure Storage**: Passwords stored with bcrypt hashing
- **Database**: Neon Serverless PostgreSQL with SQLModel ORM

## Tech Stack

- **Backend Framework**: FastAPI
- **Database**: Neon Serverless PostgreSQL
- **ORM**: SQLModel
- **Authentication**: JWT with python-jose
- **Password Hashing**: Bcrypt with passlib
- **Validation**: Pydantic
- **Async Support**: ASGI with uvicorn

## Project Structure

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py                 # FastAPI application entry point
│   ├── config/
│   │   ├── __init__.py
│   │   └── settings.py         # Configuration management with Pydantic Settings
│   ├── models/
│   │   ├── __init__.py
│   │   ├── models.py           # SQLModel database models (User, Task, Session)
│   │   └── schemas.py          # Pydantic request/response schemas
│   ├── auth/
│   │   ├── __init__.py
│   │   ├── utils.py            # Authentication utilities (hashing, JWT)
│   │   └── dependencies.py     # Authentication dependencies (get_current_user)
│   ├── database/
│   │   ├── __init__.py
│   │   └── database.py         # Database connection and session management
│   └── routes/
│       ├── __init__.py
│       ├── auth.py             # Authentication endpoints
│       └── tasks.py            # Task management endpoints
├── requirements.txt            # Python dependencies
├── .env.example               # Environment variables template
├── .gitignore                 # Git ignore rules
└── test_api.py                # Comprehensive test suite
```

## Database Schema

### User Entity
- `id`: Integer, Primary Key, Auto Increment
- `username`: String(50), Unique, Indexed
- `email`: String(100), Unique, Indexed
- `password`: String(255), Hashed with bcrypt

### Task Entity
- `id`: Integer, Primary Key, Auto Increment
- `user_id`: Integer, Foreign Key → users.id, Indexed
- `title`: String(200), Not Null
- `description`: String(1000), Nullable
- `due_date`: DateTime, Nullable
- `priority`: Enum('High', 'Medium', 'Low'), Default 'Medium'
- `tags`: String(500), Nullable (comma-separated)
- `recursion_pattern`: String(100), Nullable
- `completed`: Boolean, Default False
- `created_at`: DateTime, Auto-generated
- `updated_at`: DateTime, Auto-updated

### Session Entity
- `id`: Integer, Primary Key, Auto Increment
- `user_id`: Integer, Foreign Key → users.id, Indexed
- `token`: String(500), Indexed
- `metadata`: String(1000), Nullable (JSON)
- `expiry`: DateTime, Indexed
- `created_at`: DateTime, Auto-generated

## Quick Start

### Prerequisites
- Python 3.10+
- pip package manager
- Neon PostgreSQL account

### Installation

1. Clone the repository
2. Navigate to the backend directory
3. Install dependencies:

```bash
pip install -r requirements.txt
```

4. Configure environment variables:
   - Copy `.env.example` to `.env`
   - Update the database URL with your Neon credentials
   - Generate a new SECRET_KEY for production

5. Start the application:

```bash
uvicorn app.main:app --reload
```

### API Endpoints

#### Authentication
- `POST /auth/signup` - Register new user
- `POST /auth/login` - Authenticate and get JWT token
- `GET /auth/me` - Get current user info

#### Task Management
- `POST /tasks/` - Create new task
- `GET /tasks/` - Get all tasks (with optional filters)
- `GET /tasks/{id}` - Get specific task
- `PUT /tasks/{id}` - Update task
- `PATCH /tasks/{id}/toggle` - Toggle completion status
- `DELETE /tasks/{id}` - Delete task

## Usage Examples

### Using cURL

1. Register a user:
```bash
curl -X POST "http://localhost:8000/auth/signup" \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "email": "test@example.com", "password": "testpass123"}'
```

2. Login to get token:
```bash
curl -X POST "http://localhost:8000/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "password": "testpass123"}'
```

3. Create a task (using the token from login):
```bash
curl -X POST "http://localhost:8000/tasks/" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title": "Sample task", "description": "A sample task description"}'
```

### Using Swagger UI

1. Visit `http://localhost:8000/docs` in your browser
2. Use the interactive API documentation to test endpoints
3. Authenticate using the login endpoint and use the token

## Deployment

### Production Deployment Tips

1. Generate a strong SECRET_KEY for production:
```python
import secrets
print(secrets.token_hex(32))
```

2. Update CORS settings for production:
```python
# In app/main.py, change:
allow_origins=["https://yourdomain.com", "https://www.yourdomain.com"]
```

3. Disable echo mode in production:
```python
# In app/database/database.py, change:
echo=False  # instead of echo=True
```

4. Use a production server:
```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4
```

## Dependencies

- fastapi==0.115.5
- uvicorn[standard]==0.32.1
- sqlmodel==0.0.22
- psycopg2-binary==2.9.10
- python-dotenv==1.0.1
- python-jose[cryptography]==3.3.0
- passlib[bcrypt]==1.7.4
- python-multipart==0.0.20
- pydantic[email]==2.10.3
- pydantic-settings==2.7.0