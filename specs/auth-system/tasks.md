# Tasks: Evolution Todo App – Auth System (Login & Signup)

**Feature**: Evolution Todo App – Auth System (Login & Signup)
**Created**: 2026-01-20
**Status**: Draft
**Branch**: 004-auth-system

## Phase 1: Setup

### Goal
Initialize project structure and install dependencies required for the authentication system.

### Independent Test Criteria
- Virtual environment is created and activated
- All required dependencies are installed
- Backend directory structure is created as specified
- Environment variables are properly configured

### Tasks
- [ ] T001 Create backend directory structure: backend/{main.py,db/{session.py,base.py},models/{user.py},schemas/{auth.py},routers/{auth.py},core/{security.py},alembic/.gitkeep}
- [ ] T002 [P] Create frontend auth pages directory: frontend/app/auth/{register/page.tsx,login/page.tsx}
- [ ] T003 Set up Python virtual environment in backend directory
- [ ] T004 [P] Install backend dependencies: fastapi, sqlmodel, alembic, passlib[bcrypt], python-multipart, psycopg2-binary, python-jose[cryptography], email-validator
- [ ] T005 Create backend/.env file with DATABASE_URL placeholder
- [ ] T006 [P] Create frontend/.env.local with NEXT_PUBLIC_API_URL placeholder
- [ ] T007 Initialize gitignore for backend and frontend directories

## Phase 2: Foundational Components

### Goal
Establish core infrastructure components that are required for all user stories.

### Independent Test Criteria
- Database connection is configured
- SQLModel base is established
- Alembic is configured for migrations
- CORS is properly configured
- Health check endpoint is available

### Tasks
- [ ] T008 Configure SQLModel database engine and session in backend/db/session.py
- [ ] T009 Create SQLModel base class in backend/db/base.py
- [ ] T010 Configure Alembic for database migrations (alembic.ini, alembic/env.py)
- [ ] T011 Create initial FastAPI app in backend/main.py with CORS middleware
- [ ] T012 [P] Implement health check endpoint GET /api/v1/auth/health in main.py
- [ ] T013 Create security utility functions in backend/core/security.py for password hashing
- [ ] T014 Configure CORS settings to allow http://localhost:3000

## Phase 3: User Story 1 - New User Registration (Priority: P1)

### Goal
Implement user registration functionality allowing new users to create accounts.

### Independent Test Criteria
- User can navigate to registration page
- User can enter email and password
- Form validates input on frontend
- Backend accepts registration requests
- User is created in database with hashed password
- Duplicate email registration is rejected
- Success/error messages are displayed appropriately

### Acceptance Tests
- [ ] T015 [P] [US1] Create Pydantic schema for registration request in backend/schemas/auth.py
- [ ] T016 [P] [US1] Create Pydantic schema for registration response in backend/schemas/auth.py

### Implementation Tasks
- [ ] T017 [US1] Create User model in backend/models/user.py matching data model specification
- [ ] T018 [P] [US1] Create registration endpoint POST /api/v1/auth/register in backend/routers/auth.py
- [ ] T019 [US1] Implement email validation in registration endpoint
- [ ] T020 [US1] Implement password hashing in registration endpoint
- [ ] T021 [US1] Implement duplicate email check in registration endpoint
- [ ] T022 [US1] Create registration page UI in frontend/app/auth/register/page.tsx
- [ ] T023 [US1] Implement registration form with validation in frontend
- [ ] T024 [US1] Connect frontend registration form to backend endpoint
- [ ] T025 [US1] Add error handling and loading states to registration page

## Phase 4: User Story 2 - User Authentication (Priority: P1)

### Goal
Implement user login functionality allowing existing users to authenticate.

### Independent Test Criteria
- User can navigate to login page
- User can enter email and password
- Backend validates credentials correctly
- Proper error messages are returned for invalid credentials
- Successful login returns appropriate response
- Frontend handles login success/error states

### Acceptance Tests
- [ ] T026 [P] [US2] Create Pydantic schema for login request in backend/schemas/auth.py
- [ ] T027 [P] [US2] Create Pydantic schema for login response in backend/schemas/auth.py

### Implementation Tasks
- [ ] T028 [US2] Create login endpoint POST /api/v1/auth/login in backend/routers/auth.py
- [ ] T029 [US2] Implement credential validation in login endpoint
- [ ] T030 [US2] Implement password verification against hashed password
- [ ] T031 [US2] Return appropriate responses for valid/invalid credentials
- [ ] T032 [US2] Create login page UI in frontend/app/auth/login/page.tsx
- [ ] T033 [US2] Implement login form in frontend
- [ ] T034 [US2] Connect frontend login form to backend endpoint
- [ ] T035 [US2] Add error handling and loading states to login page

## Phase 5: User Story 3 - Health Check Access (Priority: P2)

### Goal
Ensure health check endpoint is properly integrated and accessible.

### Independent Test Criteria
- Health check endpoint returns status 200
- Response includes appropriate status and timestamp
- Endpoint is accessible without authentication

### Implementation Tasks
- [ ] T036 [US3] Verify health endpoint is properly exposed at GET /api/v1/auth/health
- [ ] T037 [US3] Ensure health endpoint returns appropriate JSON response with status and timestamp
- [ ] T038 [US3] Confirm health endpoint doesn't require authentication

## Phase 6: Database Migrations

### Goal
Create and apply database migrations for the User table.

### Independent Test Criteria
- Alembic migration for User table is generated
- Migration can be applied successfully to database
- User table exists in database with correct schema

### Implementation Tasks
- [ ] T039 Generate Alembic migration for User model
- [ ] T040 Apply migration to database
- [ ] T041 Verify User table exists in database with correct columns and constraints
- [ ] T042 Update alembic/env.py to include User model

## Phase 7: API Router Integration

### Goal
Integrate authentication router with main FastAPI application.

### Independent Test Criteria
- Auth router is properly mounted in main application
- All auth endpoints are accessible via correct paths
- API documentation includes auth endpoints

### Implementation Tasks
- [ ] T043 Mount auth router in backend/main.py at /api/v1/auth prefix
- [ ] T044 Verify all auth endpoints appear in FastAPI documentation
- [ ] T045 Test that endpoints are accessible at correct paths

## Phase 8: Frontend API Client

### Goal
Create centralized API client for backend communication.

### Independent Test Criteria
- Centralized API client exists
- Client properly handles requests to backend
- Error handling is implemented consistently

### Implementation Tasks
- [ ] T046 Create centralized API client in frontend/lib/api.ts
- [ ] T047 Implement request/response interceptors in API client
- [ ] T048 Connect registration form to use API client
- [ ] T049 Connect login form to use API client

## Phase 9: Testing & Validation

### Goal
Implement tests and validate all functionality works as expected.

### Independent Test Criteria
- Registration endpoint properly creates users
- Passwords are correctly hashed
- Duplicate email registration is rejected
- Login validates credentials correctly
- All endpoints return appropriate status codes
- Frontend pages function without errors

### Implementation Tasks
- [ ] T050 Write tests for registration endpoint
- [ ] T051 Write tests for login endpoint
- [ ] T052 Verify user is inserted into database during registration
- [ ] T053 Verify password is hashed during registration
- [ ] T054 Test duplicate email rejection
- [ ] T055 Test login with valid credentials
- [ ] T056 Test login with invalid credentials
- [ ] T057 Run all tests and fix any failures

## Phase 10: Polish & Cross-Cutting Concerns

### Goal
Address edge cases, security considerations, and finalize the implementation.

### Independent Test Criteria
- Error messages are informative but not revealing
- Security best practices are followed
- Edge cases are handled appropriately
- Documentation is complete
- All success criteria are met

### Implementation Tasks
- [ ] T058 Implement proper error handling for database connection issues
- [ ] T059 Add email format validation on frontend
- [ ] T060 Implement rate limiting for authentication endpoints (if needed)
- [ ] T061 Add logging for authentication events
- [ ] T062 Verify all security requirements from constitution are met
- [ ] T063 Update README with setup and usage instructions
- [ ] T064 Run backend and verify it starts without errors on port 8000
- [ ] T065 Verify health endpoint returns 200 status
- [ ] T066 Confirm API documentation is available at /docs
- [ ] T067 Test end-to-end flow: register new user, verify in database, login with credentials

## Dependencies

### User Story Completion Order
1. User Story 1 (Registration) - Foundation for all other stories
2. User Story 2 (Authentication) - Depends on User Story 1 (needs users to exist)
3. User Story 3 (Health Check) - Independent, can be done anytime

### Critical Path
T001 → T003 → T004 → T008 → T009 → T010 → T011 → T017 → T039 → T040 → T018 → T043 → T022 → T032

## Parallel Execution Examples

### Per User Story 1 (Registration)
- T015, T016 can run in parallel (schema definitions)
- T018, T022 can run in parallel (backend endpoint and frontend page)

### Per User Story 2 (Authentication)
- T026, T027 can run in parallel (schema definitions)
- T028, T032 can run in parallel (backend endpoint and frontend page)

## Implementation Strategy

### MVP First Approach
1. Implement minimal backend with registration endpoint (T001-T018)
2. Add database migration support (T039-T042)
3. Create basic frontend registration page (T022-T025)
4. Implement login functionality (T026-T035)
5. Complete all testing and polish (T046-T067)

### Incremental Delivery
- After Phase 3: Registration functionality complete and testable
- After Phase 4: Full authentication flow complete
- After Phase 9: Fully tested and validated system
- After Phase 10: Production-ready implementation