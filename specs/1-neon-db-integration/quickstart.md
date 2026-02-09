# Quickstart Guide: Neon Database Integration

## Overview

This guide provides a fast setup and deployment process for the FastAPI todo application with Neon PostgreSQL integration. Follow these steps to get the application running quickly.

## Prerequisites

- Python 3.10 or higher
- pip package manager
- Neon PostgreSQL account with database created
- Git (optional, for cloning)

## Step 1: Environment Setup

### Clone or Create Project Directory
```bash
mkdir hackathon-todo
cd hackathon-todo
```

### Create Virtual Environment
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

## Step 2: Install Dependencies

Create `requirements.txt`:
```txt
fastapi==0.115.5
uvicorn[standard]==0.32.1
sqlmodel==0.0.22
psycopg2-binary==2.9.10
python-dotenv==1.0.1
python-jose[cryptography]==3.3.0
passlib[bcrypt]==1.7.4
python-multipart==0.0.20
pydantic[email]==2.10.3
pydantic-settings==2.7.0
pytest==8.3.3
httpx==0.27.2
```

Install dependencies:
```bash
pip install -r requirements.txt
```

## Step 3: Environment Configuration

Create `.env` file (do not commit to version control):
```env
DATABASE_URL=postgresql://your_username:your_password@ep-your_endpoint_name-pooler.c-3.us-east-1.aws.neon.tech/your_database?sslmode=require
SECRET_KEY=your_super_secret_key_here_generate_a_random_one
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

Create `.env.example` for documentation:
```env
DATABASE_URL=postgresql://username:password@host:port/database?sslmode=require
SECRET_KEY=your_secret_key_here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

## Step 4: Directory Structure

Create the project structure:
```bash
mkdir -p app/{config,models,auth,database,routes}
touch app/__init__.py
touch app/config/__init__.py
touch app/models/__init__.py
touch app/auth/__init__.py
touch app/database/__init__.py
touch app/routes/__init__.py
```

## Step 5: Create Core Files

### Configuration (`app/config/settings.py`)
```python
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    DATABASE_URL: str
    SECRET_KEY: str
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30

    class Config:
        env_file = ".env"

settings = Settings()
```

### Database Models (`app/models/models.py`)
```python
from sqlmodel import SQLModel, Field, Relationship
from datetime import datetime
from enum import Enum
from typing import Optional, TYPE_CHECKING

if TYPE_CHECKING:
    from app.models.models import Task, Session

class PriorityEnum(Enum):
    HIGH = "High"
    MEDIUM = "Medium"
    LOW = "Low"

class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    username: str = Field(unique=True, index=True, max_length=50)
    email: str = Field(unique=True, index=True, max_length=100)
    password: str = Field(max_length=255)

    # Relationships
    tasks: list["Task"] = Relationship(back_populates="user", sa_relationship_kwargs={"cascade": "all, delete-orphan"})
    sessions: list["Session"] = Relationship(back_populates="user", sa_relationship_kwargs={"cascade": "all, delete-orphan"})

class Task(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: int = Field(foreign_key="user.id", index=True)
    title: str = Field(max_length=200)
    description: Optional[str] = Field(default=None, max_length=1000)
    due_date: Optional[datetime] = Field(default=None)
    priority: PriorityEnum = Field(default=PriorityEnum.MEDIUM)
    tags: Optional[str] = Field(default=None, max_length=500)  # comma-separated
    recursion_pattern: Optional[str] = Field(default=None, max_length=100)
    completed: bool = Field(default=False)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    # Relationships
    user: User = Relationship(back_populates="tasks")

class Session(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: int = Field(foreign_key="user.id", index=True)
    token: str = Field(max_length=500, index=True)  # hashed token
    metadata: Optional[str] = Field(default=None, max_length=1000)  # JSON string
    expiry: datetime = Field(index=True)
    created_at: datetime = Field(default_factory=datetime.utcnow)

    # Relationships
    user: User = Relationship(back_populates="sessions")
```

### Pydantic Schemas (`app/models/schemas.py`)
```python
from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List
from enum import Enum

class PriorityEnum(str, Enum):
    HIGH = "High"
    MEDIUM = "Medium"
    LOW = "Low"

# Authentication Schemas
class UserSignup(BaseModel):
    username: str
    email: str
    password: str

class UserLogin(BaseModel):
    username: str
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str

class UserResponse(BaseModel):
    id: int
    username: str
    email: str

    class Config:
        from_attributes = True

# Task Schemas
class TaskCreate(BaseModel):
    title: str
    description: Optional[str] = None
    due_date: Optional[datetime] = None
    priority: Optional[PriorityEnum] = PriorityEnum.MEDIUM
    tags: Optional[List[str]] = []
    recursion_pattern: Optional[str] = None

class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    due_date: Optional[datetime] = None
    priority: Optional[PriorityEnum] = None
    tags: Optional[List[str]] = None
    recursion_pattern: Optional[str] = None
    completed: Optional[bool] = None

class TaskResponse(BaseModel):
    id: int
    user_id: int
    title: str
    description: Optional[str]
    due_date: Optional[datetime] = None
    priority: PriorityEnum
    tags: List[str]
    recursion_pattern: Optional[str] = None
    completed: bool
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
```

## Step 6: Run the Application

Start the server:
```bash
uvicorn app.main:app --reload --port 8000
```

Access the application:
- API Documentation: http://localhost:8000/docs
- Alternative Documentation: http://localhost:8000/redoc

## API Endpoint Examples

### Authentication
```bash
# Register a new user
curl -X POST "http://localhost:8000/auth/signup" \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "email": "test@example.com", "password": "securepassword"}'

# Login
curl -X POST "http://localhost:8000/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "password": "securepassword"}'
```

### Task Management
```bash
# Create a task (with JWT token from login)
curl -X POST "http://localhost:8000/tasks/" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title": "Sample Task", "description": "A sample task", "priority": "Medium", "tags": ["sample", "test"]}'

# Get all tasks
curl -X GET "http://localhost:8000/tasks/" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Testing

Run the test suite:
```bash
pytest test_api.py -v
```

## Troubleshooting

### Common Issues

1. **Database Connection Error**:
   - Verify your Neon database URL is correct
   - Check that SSL mode is set to 'require'
   - Ensure your IP is whitelisted in Neon console

2. **Environment Variables Not Loading**:
   - Confirm .env file is in the correct location
   - Check that python-dotenv is installed
   - Verify the .env file format is correct

3. **Authentication Failing**:
   - Make sure you're sending the JWT token correctly in the Authorization header
   - Verify the token hasn't expired (default 30 minutes)
   - Check that the SECRET_KEY matches between token generation and validation

### Quick Checks

1. Verify database connection:
   ```python
   from app.database.database import engine
   from sqlmodel import create_engine

   # Test connection
   with engine.connect() as conn:
       print("Database connected successfully")
   ```

2. Check environment variables:
   ```bash
   python -c "from app.config.settings import settings; print(settings.DATABASE_URL)"
   ```