# Implementation Plan: Evolution Todo App – Auth System (Login & Signup)

**Feature**: Evolution Todo App – Auth System (Login & Signup)
**Created**: 2026-01-20
**Status**: Draft
**Branch**: 004-auth-system

## Technical Context

This implementation plan outlines the development of a complete authentication system for the Evolution Todo App. The system will include user registration, login functionality, and health checks, all backed by a Neon PostgreSQL database. The backend will be built with FastAPI, utilizing SQLModel for ORM and Alembic for database migrations.

**Technologies to be used:**
- Backend: Python 3.10+, FastAPI, SQLModel, Alembic
- Database: Neon PostgreSQL
- Security: passlib for password hashing, bcrypt
- Frontend: Next.js (App Router) with TypeScript
- CORS: Proper configuration for localhost:3000 access

**All unknowns have been researched and resolved - see research.md for details.**

## Constitution Check

- [x] All development follows SDD sequence: Spec → Plan → Tasks → Implement
- [x] Authentication system will be implemented as specified
- [x] Data isolation: User data will be stored securely in Neon PostgreSQL
- [x] Monorepo integrity: Following Next.js frontend and FastAPI backend structure
- [x] Persistent database: Using Neon Serverless PostgreSQL via SQLModel ORM

## Gates

### Gate 1: Architecture Feasibility
✅ Confirmed: FastAPI + SQLModel + Neon PostgreSQL is a proven architecture combination

### Gate 2: Dependency Availability
✅ Confirmed: All required packages (FastAPI, SQLModel, Alembic, passlib/bcrypt) are available

### Gate 3: Integration Compatibility
✅ Confirmed: Next.js can communicate with FastAPI backend via HTTP requests

## Phase 0: Research & Resolution of Unknowns

**Status**: COMPLETED - See research.md for detailed findings

### Key Resolutions:
- Neon PostgreSQL connection string format established
- Password hashing algorithm (bcrypt) and parameters (12 rounds) confirmed
- CORS configuration for development environment finalized
- SQLModel selected as ORM as specified in requirements
- Alembic confirmed for database migrations

## Phase 1: Design & Contracts

### Data Model: User Entity

**Entity Name**: User
- **id**: UUID (Primary Key, Default: gen_random_uuid())
- **email**: String (Unique, Indexed, Not Null, Max Length: 255)
- **hashed_password**: String (Not Null, Max Length: 255)
- **is_active**: Boolean (Default: True)
- **created_at**: DateTime (Default: Current Timestamp)

**Validation Rules**:
- Email must be in valid format (using email validator)
- Email must be unique across all users
- Password must meet strength requirements before hashing

### API Contracts

#### Health Check Endpoint
```
GET /api/v1/auth/health
Response: 200 OK {"status": "healthy", "timestamp": "ISO8601"}
```

#### User Registration Endpoint
```
POST /api/v1/auth/register
Request Body: {"email": "user@example.com", "password": "securePassword123"}
Response: 201 Created {"message": "User created successfully", "user_id": "uuid"}
Error Responses:
- 400 Bad Request: Invalid email format or weak password
- 409 Conflict: Email already exists
- 422 Unprocessable Entity: Validation errors
```

#### User Login Endpoint
```
POST /api/v1/auth/login
Request Body: {"email": "user@example.com", "password": "securePassword123"}
Response: 200 OK {"message": "Login successful", "token": "jwt_token"}
Error Responses:
- 401 Unauthorized: Invalid credentials
- 422 Unprocessable Entity: Validation errors
```

### Frontend Page Contracts

#### Registration Page: /auth/register
- Form with email and password fields
- Client-side validation for email format and password strength
- Submission handler that calls POST /api/v1/auth/register
- Loading, success, and error state indicators

#### Login Page: /auth/login
- Form with email and password fields
- Submission handler that calls POST /api/v1/auth/login
- Redirect to dashboard on successful login
- Loading, success, and error state indicators

## Phase 2: Implementation Approach

### Phase 2A: Backend Foundation
1. Set up Python virtual environment
2. Install dependencies: FastAPI, SQLModel, Alembic, passlib, bcrypt, psycopg2-binary
3. Create backend folder structure
4. Configure .env file with DATABASE_URL
5. Create main.py with FastAPI app and CORS middleware
6. Implement health check endpoint

### Phase 2B: Database Layer
1. Configure SQLModel base class
2. Configure Alembic for migrations
3. Create User model matching data model
4. Generate and run initial migration
5. Verify table creation in Neon dashboard

### Phase 2C: Authentication Logic
1. Create security utilities for password hashing
2. Define Pydantic schemas for request/response validation
3. Create auth router with proper prefix
4. Implement registration endpoint with validation and duplicate checking
5. Implement login endpoint with credential verification
6. Integrate auth router with main application

### Phase 2D: Frontend Implementation
1. Configure NEXT_PUBLIC_API_URL environment variable
2. Create centralized API client for backend communication
3. Implement registration page with form handling
4. Implement login page with form handling
5. Add error handling and loading states

### Phase 2E: Testing & Validation
1. Unit tests for backend endpoints
2. Manual testing of frontend pages
3. End-to-end integration testing
4. Verification of user creation in database
5. Confirmation of proper error handling

## Risk Analysis

### High-Risk Areas
- **Database Connection**: Potential connectivity issues with Neon PostgreSQL
- **Security**: Improper password handling or storage could lead to vulnerabilities
- **CORS**: Incorrect configuration may block legitimate requests

### Mitigation Strategies
- Implement comprehensive error handling for database connections
- Follow security best practices for password hashing and storage
- Test CORS configuration thoroughly in development environment

## Success Criteria for Implementation

- [ ] Backend starts without errors on port 8000
- [ ] Health endpoint returns 200 status
- [ ] API documentation available at /docs
- [ ] User registration creates record in database with hashed password
- [ ] User login validates credentials correctly
- [ ] Duplicate email registration is properly rejected
- [ ] Frontend pages load and communicate with backend
- [ ] All endpoints return appropriate status codes
- [ ] Error messages are informative but not revealing