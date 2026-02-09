---
id: 1
title: "neon-db-integration"
stage: "spec"
date_iso: "2026-02-01"
surface: "agent"
model: "Claude Sonnet 4.5"
feature: "neon-db-integration"
branch: "1-neon-db-integration"
user: "user"
command: "/sp.specify Neon Database Integration Prompt Project Specification: Hackathon Todo API - Phase II"
labels: ["specification", "database", "authentication", "todo-app"]
links:
  spec: "specs/1-neon-db-integration/spec.md"
  ticket: null
  adr: null
  pr: null
files_yaml:
  - "specs/1-neon-db-integration/spec.md"
  - "specs/1-neon-db-integration/checklists/requirements.md"
  - "history/prompts/spec/1-neon-db-integration.spec.prompt.md"
tests_yaml: []
---

# PHR: neon-db-integration

## Original Prompt

```
Neon Database Integration Prompt
Project Specification: Hackathon Todo API - Phase II

Role Definition
You are acting as a Senior Backend Engineer and Database Architect for the project "hackathon-todo" (Phase II).
Your task is to DEFINE and IMPLEMENT a clean migration from a local database to Neon Serverless PostgreSQL and correctly integrate it with the FastAPI backend.
Strict Requirements:

Follow Spec-Kit Plus and Claude Code workflows strictly
No manual coding outside Claude Code execution
All work must be executable and verifiable


Project Context
Technology Stack

Backend Framework: Python FastAPI
ORM: SQLModel
Database Target: Neon Serverless PostgreSQL
Current State: Local database exists and must be replaced
Authentication: JWT-based (Better Auth on frontend)

Database Connection
DATABASE_URL='postgresql://neondb_owner:npg_oI3Angr5sOMZ@ep-delicate-haze-ah8dij3i-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require'

Primary Objectives
1. DATABASE MIGRATION
Requirements:

Replace the local database with Neon PostgreSQL
Configure secure connection using environment variables
Ensure compatibility with SQLModel
Enable automatic table creation on application startup
Implement proper connection pooling
Enable SSL/TLS for secure connections

Success Criteria:

Application connects to Neon database successfully
All tables are created automatically
No manual migration scripts required
Connection is secure and stable


2. DATABASE SCHEMA (MANDATORY)
Table 1: USERS
Purpose: Store user authentication information
Columns:

id - INTEGER, PRIMARY KEY, AUTO INCREMENT
username - VARCHAR(50), UNIQUE, NOT NULL
email - VARCHAR(100), UNIQUE, NOT NULL
password - VARCHAR(255), NOT NULL (must be hashed with bcrypt)

Constraints:

Unique constraint on username
Unique constraint on email
Index on username for fast lookups
Index on email for fast lookups

Relationships:

One-to-many with tasks table
One-to-many with sessions table
Cascade delete: when user is deleted, all their tasks and sessions are deleted


Table 2: TASKS
Purpose: Store user tasks/todos
Columns:

id - INTEGER, PRIMARY KEY, AUTO INCREMENT
user_id - INTEGER, FOREIGN KEY → users.id, NOT NULL
title - VARCHAR(200), NOT NULL
description - VARCHAR(1000), NULLABLE
due_date - TIMESTAMP, NULLABLE
priority - ENUM('High', 'Medium', 'Low'), DEFAULT 'Medium'
tags - VARCHAR(500), NULLABLE (stored as comma-separated list)
recursion_pattern - VARCHAR(100), NULLABLE
completed - BOOLEAN, DEFAULT FALSE, NOT NULL
created_at - TIMESTAMP, NOT NULL
updated_at - TIMESTAMP, NOT NULL

Constraints:

Foreign key constraint: user_id REFERENCES users.id) ON DELETE CASCADE
Index on user_id for fast user-based queries
Index on completed for filtering
Index on created_at for sorting

Relationships:

Many-to-one with users table (each task belongs to one user)

Business Rules:

Tasks MUST be associated with a user
Users can only access their own tasks (enforce at application level)
When a user is deleted, all their tasks are automatically deleted


Table 3: SESSIONS
Purpose: Track JWT sessions and manage token lifecycle
Columns:

id - INTEGER, PRIMARY KEY, AUTO INCREMENT
user_id - INTEGER, FOREIGN KEY → users.id, NOT NULL
token - VARCHAR(500), NOT NULL
metadata - VARCHAR(1000), NULLABLE (JSON string for additional data)
expiry - TIMESTAMP, NOT NULL
created_at - TIMESTAMP, NOT NULL

Constraints:

Foreign key constraint: user_id REFERENCES users.id) ON DELETE CASCADE
Index on user_id for fast user-based queries
Index on token for fast token lookups
Index on expiry for cleanup operations

Relationships:

Many-to-one with users table (each session belongs to one user)

Best Practices Applied:

Store token hash (not plain token) for security
Include expiry timestamp for automatic cleanup
Store metadata as JSON string for flexibility
Enable quick token validation queries


3. BACKEND INTEGRATION
Requirements:
Database Connection

Use SQLModel's create_engine() with Neon PostgreSQL URL
Implement connection pooling:

pool_size=5
max_overflow=10
pool_pre_ping=True (verify connections before use)


Enable echo mode for development (echo=True)
Disable echo for production

Database Initialization

Create init_db() function to create all tables
Call init_db() on application startup using FastAPI's lifespan
Use SQLModel's SQLModel.metadata.create_all(engine)
No manual migration scripts required

Session Management

Implement get_session() dependency for route handlers
Use context manager to ensure proper session cleanup
Yield session to route handlers
Automatic commit/rollback on success/failure

Environment Configuration

Load database URL from .env file
Use pydantic-settings for configuration management
Never hardcode connection strings
Provide .env.example template


4. AUTHENTICATION VERIFICATION
Endpoints to Implement:
POST /auth/signup
Purpose: Register new user
Request Body:
json{
  "username": "string",
  "email": "string",
  "password": "string"
}
Validation:

Username: 3-50 characters, unique
Email: valid email format, unique
Password: minimum 6 characters

Process:

Validate input data
Check username uniqueness
Check email uniqueness
Hash password with bcrypt
Create user in database
Return user object (without password)

Response (201):
json{
  "id": 1,
  "username": "string",
  "email": "string"
}
Errors:

400: Username/email already exists
422: Validation error


POST /auth/login
Purpose: Authenticate user and return JWT token
Request Body:
json{
  "username": "string",
  "password": "string"
}
Process:

Find user by username
Verify password using bcrypt
Generate JWT token with user information
Set token expiration (default 30 minutes)
Store session in sessions table
Return token

Response (200):
json{
  "access_token": "string",
  "token_type": "bearer"
}
Errors:

401: Invalid credentials


GET /auth/me
Purpose: Get current authenticated user info
Headers:
Authorization: Bearer <token>
Process:

Extract token from Authorization header
Verify token signature and expiration
Extract username from token
Load user from database
Return user information

Response (200):
json{
  "id": 1,
  "username": "string",
  "email": "string"
}
Errors:

401: Invalid/expired token


JWT Token Requirements

Algorithm: HS256
Secret Key: From environment variable (never hardcoded)
Expiration: 30 minutes (configurable)
Claims: Include username in 'sub' field
Validation: Verify signature and expiration on every request


5. TASK FEATURES (END-TO-END)
All task endpoints MUST:

Require authentication (JWT token in Authorization header)
Enforce user isolation (users can only access their own tasks)
Return proper HTTP status codes
Validate all inputs with Pydantic


POST /tasks/
Purpose: Create new task
Headers:
Authorization: Bearer <token>
Request Body:
json{
  "title": "string",
  "description": "string",
  "due_date": "2024-12-31T23:59:59",
  "priority": "High|Medium|Low",
  "tags": ["string"],
  "recursion_pattern": "string"
}
Process:

Authenticate user from token
Validate input data
Convert tags array to comma-separated string
Create task with user_id from authenticated user
Set created_at and updated_at timestamps
Save to database
Return task object with tags as array

Response (201):
json{
  "id": 1,
  "user_id": 1,
  "title": "string",
  "description": "string",
  "due_date": "2024-12-31T23:59:59",
  "priority": "High",
  "tags": ["string"],
  "recursion_pattern": "string",
  "completed": false,
  "created_at": "2024-02-01T10:00:00",
  "updated_at": "2024-02-01T10:00:00"
}

GET /tasks/
Purpose: Get all tasks for authenticated user
Headers:
Authorization: Bearer <token>
Query Parameters:

completed (optional): boolean - filter by completion status
priority (optional): string - filter by priority level

Examples:
GET /tasks/
GET /tasks/?completed=false
GET /tasks/?priority=High
GET /tasks/?completed=false&priority=High
Process:

Authenticate user from token
Query tasks WHERE user_id = current_user.id
Apply optional filters (completed, priority)
Order by created_at DESC (newest first)
Convert tags from string to array for each task
Return array of tasks

Response (200):
json[
  {
    "id": 1,
    "user_id": 1,
    "title": "string",
    "description": "string",
    "due_date": "2024-12-31T23:59:59",
    "priority": "High",
    "tags": ["string"],
    "recursion_pattern": "string",
    "completed": false,
    "created_at": "2024-02-01T10:00:00",
    "updated_at": "2024-02-01T10:00:00"
  }
]
User Isolation:

MUST filter by user_id in SQL query
Users CANNOT see other users' tasks
No authorization errors if other user's task ID is provided (return 404)


GET /tasks/{task_id}
Purpose: Get specific task by ID
Headers:
Authorization: Bearer <token>
Process:

Authenticate user from token
Query task WHERE id = task_id AND user_id = current_user.id
If not found, return 404
Convert tags from string to array
Return task object

Response (200):
json{
  "id": 1,
  "user_id": 1,
  "title": "string",
  "description": "string",
  "due_date": "2024-12-31T23:59:59",
  "priority": "High",
  "tags": ["string"],
  "recursion_pattern": "string",
  "completed": false,
  "created_at": "2024-02-01T10:00:00",
  "updated_at": "2024-02-01T10:00:00"
}
Errors:

404: Task not found or doesn't belong to user


PUT /tasks/{task_id}
Purpose: Update existing task
Headers:
Authorization: Bearer <token>
Request Body (all fields optional):
json{
  "title": "string",
  "description": "string",
  "due_date": "2024-12-31T23:59:59",
  "priority": "High|Medium|Low",
  "tags": ["string"],
  "recursion_pattern": "string",
  "completed": boolean
}
Process:

Authenticate user from token
Find task WHERE id = task_id AND user_id = current_user.id
If not found, return 404
Update only provided fields
Convert tags array to string if provided
Update updated_at timestamp
Save to database
Return updated task with tags as array

Response (200):
json{
  "id": 1,
  "user_id": 1,
  "title": "updated string",
  "description": "updated string",
  "due_date": "2024-12-31T23:59:59",
  "priority": "Medium",
  "tags": ["updated"],
  "recursion_pattern": "string",
  "completed": true,
  "created_at": "2024-02-01T10:00:00",
  "updated_at": "2024-02-01T14:30:00"
}
Errors:

404: Task not found or doesn't belong to user
422: Validation error


PATCH /tasks/{task_id}/toggle
Purpose: Toggle task completion status
Headers:
Authorization: Bearer <token>
Process:

Authenticate user from token
Find task WHERE id = task_id AND user_id = current_user.id
If not found, return 404
Toggle completed: task.completed = not task.completed
Update updated_at timestamp
Save to database
Return updated task

Response (200):
json{
  "id": 1,
  "user_id": 1,
  "title": "string",
  "description": "string",
  "due_date": "2024-12-31T23:59:59",
  "priority": "High",
  "tags": ["string"],
  "recursion_pattern": "string",
  "completed": true,
  "created_at": "2024-02-01T10:00:00",
  "updated_at": "2024-02-01T15:00:00"
}

DELETE /tasks/{task_id}
Purpose: Delete task
Headers:
Authorization: Bearer <token>
Process:

Authenticate user from token
Find task WHERE id = task_id AND user_id = current_user.id
If not found, return 404
Delete task from database
Return success message

Response (200):
json{
  "message": "Task deleted successfully"
}
Errors:

404: Task not found or doesn't belong to user


Rules & Constraints
Code Quality

Use SQLModel correctly with proper type hints
Follow FastAPI best practices
Implement proper error handling
Use Pydantic for all request/response validation
Add docstrings to all functions
Use dependency injection for database sessions

Security

NEVER store plain text passwords
ALWAYS hash passwords with bcrypt
ALWAYS validate JWT tokens on protected routes
NEVER hardcode secrets or connection strings
ALWAYS use environment variables for configuration
ALWAYS enforce user isolation at the database query level
Use parameterized queries (SQLModel handles this)

Architecture

Separate models from schemas
Keep routes clean and focused
Use proper HTTP status codes
Return consistent error responses
Implement CORS for frontend integration

Database

Use connection pooling
Enable SSL mode for Neon
Implement proper indexes
Use foreign key constraints
Enable cascade delete where appropriate

Production Readiness

Load configuration from environment
Provide .env.example template
Add .gitignore for sensitive files
Include comprehensive documentation
Provide testing scripts


Validation Requirements
Before considering the implementation complete, you MUST verify:
Database Verification

 Neon database connection successful
 All three tables created (users, tasks, sessions)
 Foreign key relationships established
 Indexes created on appropriate columns
 SSL connection enabled

Authentication Verification

 Signup endpoint works

 Creates user with hashed password
 Validates unique username
 Validates unique email
 Returns user object (201)


 Login endpoint works

 Validates credentials
 Generates JWT token
 Stores session in database
 Returns token (200)


 Token validation works

 Valid tokens accepted
 Invalid tokens rejected (401)
 Expired tokens rejected (401)


 Get current user works

 Returns user info for valid token
 Rejects invalid tokens



Task CRUD Verification

 Create task works

 Task associated with authenticated user
 All fields saved correctly
 Tags converted to/from array
 Returns complete task (201)


 Get all tasks works

 Returns only user's tasks
 Filters work (completed, priority)
 Tasks ordered by created_at
 Returns array (200)


 Get single task works

 Returns task if belongs to user
 Returns 404 if not found or unauthorized


 Update task works

 Updates only provided fields
 Updates updated_at timestamp
 Returns updated task (200)
 Returns 404 if unauthorized


 Toggle completion works

 Toggles between true/false
 Returns updated task (200)


 Delete task works

 Deletes task from database
 Returns success message (200)
 Returns 404 if unauthorized



User Isolation Verification

 Users can only see their own tasks
 Users cannot update other users' tasks
 Users cannot delete other users' tasks
 Database queries filter by user_id
 No authorization bypass possible

Security Verification

 Passwords are hashed (never plain text)
 JWT tokens are signed correctly
 Token expiration is enforced
 Protected routes require valid token
 Input validation prevents injection
 Error messages don't leak sensitive info


Assumptions & Documentation
If Assumptions Are Required:

Explicitly document them in code comments
Provide reasoning for architectural decisions
Note any deviations from specification
Suggest improvements for future iterations

Required Documentation:

README.md - Project overview and quick start
SETUP.md - Detailed installation instructions
API_DOCUMENTATION.md - Complete API reference
VALIDATION_CHECKLIST.md - Testing checklist
Code comments - For complex logic


Success Criteria
The implementation is considered successful when:

✅ Application connects to Neon PostgreSQL
✅ All tables are created automatically
✅ Signup flow works end-to-end
✅ Login flow works and returns JWT token
✅ Token validation works on protected routes
✅ All task CRUD operations work
✅ User isolation is enforced
✅ Filters work correctly
✅ All validation requirements pass
✅ Comprehensive test suite provided
✅ Documentation is complete
✅ Code follows best practices
✅ Security measures are implemented
✅ Production-ready configuration


Execution Workflow
Step-by-Step Process:

Setup Project Structure

Create directory structure
Set up configuration files
Create .env and .env.example


Implement Database Layer

Create SQLModel models (User, Task, Session)
Implement database connection
Create session dependency
Implement init_db function


Implement Authentication

Create password hashing utilities
Implement JWT token generation/validation
Create authentication dependencies
Implement signup endpoint
Implement login endpoint
Implement /me endpoint


Implement Task Management

Create Pydantic schemas
Implement create task endpoint
Implement get tasks endpoint (with filters)
Implement get single task endpoint
Implement update task endpoint
Implement toggle completion endpoint
Implement delete task endpoint


Add Security & Validation

Add input validation
Enforce user isolation
Add error handling
Configure CORS


Testing & Validation

Create comprehensive test suite
Test all endpoints
Test authentication flow
Test user isolation
Test error handling


Documentation

Write README.md
Write SETUP.md
Write API_DOCUMENTATION.md
Create validation checklist
Add code comments


Final Verification

Run all tests
Verify database connection
Check all endpoints work
Verify security measures
Review documentation




Deliverables
Code Files:

app/main.py - FastAPI application
app/models/models.py - Database models
app/models/schemas.py - Pydantic schemas
app/auth/utils.py - Authentication utilities
app/auth/dependencies.py - Auth dependencies
app/database/database.py - Database connection
app/config/settings.py - Configuration
app/routes/auth.py - Authentication routes
app/routes/tasks.py - Task routes
requirements.txt - Dependencies
.env.example - Environment template
.gitignore - Git ignore rules

Documentation Files:

README.md - Project overview
SETUP.md - Installation guide
API_DOCUMENTATION.md - API reference
QUICK_REFERENCE.md - Quick commands
VALIDATION_CHECKLIST.md - Testing checklist

Testing Files:

test_api.py - Comprehensive test suite


Environment Variables
Required Variables:
env# Database Configuration
DATABASE_URL=postgresql://user:password@host:port/database?sslmode=require&channel_binding=require

# JWT Configuration
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
Security Notes:

Never commit .env to version control
Always provide .env.example as template
Generate strong SECRET_KEY for production
Use different keys for dev/staging/production


Final Notes

This specification is comprehensive and complete
All requirements are clearly defined
No ambiguity should remain
Implementation should follow Spec-Kit Plus methodology
Use Claude Code for all execution
Verify all validation requirements before completion
Document any assumptions made
Provide comprehensive testing


End of Specification
This prompt can be saved and reused for similar projects or shared with other devel
```

## Response Summary

Created a comprehensive feature specification for the Neon Database Integration project, transforming the technical requirements into a technology-agnostic specification focused on user value and business needs. The specification includes:

- User stories for registration, authentication, and task management
- Technology-agnostic functional requirements
- Key entities (User, Task, Session) without implementation details
- Measurable success criteria without specific technologies mentioned
- Quality checklist with all items validated

The specification removes all implementation details (FastAPI, SQLModel, JWT, Neon PostgreSQL, etc.) while preserving the core functionality requirements around user authentication, task management, and data isolation.

## Outcome

Successfully created a complete, technology-agnostic feature specification that meets all requirements for the Neon Database Integration project. The specification is ready for the planning phase and follows the Spec-Kit Plus methodology.

## Evaluation

The specification is comprehensive, testable, and ready for the next phase. All quality checklist items have been validated and completed.