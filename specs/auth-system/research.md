# Research Findings: Evolution Todo App Auth System

## Decision 1: Neon PostgreSQL Connection String Format
**Decision**: Use standard PostgreSQL connection string with Neon-specific parameters
**Rationale**: Neon PostgreSQL is wire-compatible with PostgreSQL, so standard connection patterns apply. The connection string should include SSL mode requirement for security.
**Configuration**:
```
DATABASE_URL=postgresql://username:password@ep-xxxx.us-east-1.aws.neon.tech/dbname?sslmode=require
```

## Decision 2: Password Hashing Algorithm and Parameters
**Decision**: Use bcrypt with 12 rounds for password hashing via passlib
**Rationale**: bcrypt is the gold standard for password hashing, and 12 rounds provides a good balance between security and performance. This aligns with OWASP recommendations for 2026.
**Implementation**:
```python
from passlib.context import CryptContext
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto", bcrypt__rounds=12)
```

## Decision 3: CORS Configuration Best Practices
**Decision**: Configure CORS to allow localhost:3000 with credentials enabled for development
**Rationale**: Required for frontend-backend communication during development. The configuration will include credentials to support authentication cookies/tokens.
**Configuration**:
```python
from fastapi.middleware.cors import CORSMiddleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## Decision 4: SQLModel vs SQLAlchemy for ORM
**Decision**: Use SQLModel as specified in the requirements
**Rationale**: SQLModel is designed specifically for FastAPI and combines SQLAlchemy with Pydantic, making it ideal for this project. It provides type hints and validation out of the box.
**Benefits**: Type safety, Pydantic integration, modern async support

## Decision 5: Alembic Configuration for Migrations
**Decision**: Use Alembic with async support for Neon PostgreSQL
**Rationale**: Alembic is the standard migration tool for SQLAlchemy/SQLModel. Neon PostgreSQL supports standard PostgreSQL migration patterns.
**Configuration**: Async support enables better performance with Neon's serverless architecture.

## Decision 6: Frontend API Client Strategy
**Decision**: Create a centralized API client using fetch with proper error handling
**Rationale**: Centralized API client ensures consistent request/response handling, error management, and authentication token propagation across the application.
**Implementation**: TypeScript-based client with generic request functions and proper typing.

## Decision 7: User Registration Validation Strategy
**Decision**: Implement both client-side and server-side validation
**Rationale**: Client-side validation improves UX, while server-side validation ensures security and data integrity regardless of client behavior.
**Validation Points**: Email format, password strength (min length, complexity), duplicate email checking.