# Research & Technical Decisions: Todo Application Recovery

**Feature**: Todo Application Recovery
**Created**: 2026-01-09
**Status**: In Progress

## Repository Audit Findings

### Empty/Incomplete Files Identified

#### Backend (`backend/src/`)
- `backend/src/__init__.py` - Empty
- `backend/src/auth_config.py` - Contains basic structure but needs full implementation
- `backend/src/main.py` - Contains basic structure but needs full implementation
- `backend/src/api/__init__.py` - Empty
- `backend/src/core/__init__.py` - Empty
- `backend/src/db/__init__.py` - Empty
- `backend/src/models/__init__.py` - Empty
- `backend/src/security/__init__.py` - Empty
- `backend/src/services/__init__.py` - Empty

#### Frontend (`frontend/src/`)
- `frontend/src/lib/__init__.py` - Empty (might be JS/TS)
- `frontend/src/types/index.ts` - May need definitions
- Various component files in `frontend/src/components/`
- App router pages in `frontend/src/app/`

## Technical Decisions Resolved

### 1. Database Schema Design

**Decision**: Use SQLModel for database modeling with proper relationships
**Rationale**: SQLModel provides Pydantic-style validation with SQLAlchemy power, perfect for FastAPI
**Alternatives considered**: Pure SQLAlchemy, Tortoise ORM, Databases
**Schema structure**:
- User: id, email, password_hash, created_at, updated_at
- Todo: id, title, description, status, due_date, priority, user_id, category_id
- Category: id, name, user_id

### 2. Authentication Approach

**Decision**: Integrate Better Auth with JWT for session management
**Rationale**: Better Auth provides secure, standardized authentication with good Next.js integration
**Alternatives considered**: Custom JWT implementation, Firebase Auth, Auth0
**Implementation**: JWT in Authorization header with refresh token mechanism

### 3. API Design Pattern

**Decision**: RESTful API with proper HTTP methods and status codes
**Rationale**: Standard approach that's well-understood and compatible with frontend frameworks
**Pattern**:
- GET /api/users/me - Get current user
- GET /api/todos - Get user's todos
- POST /api/todos - Create todo
- PUT /api/todos/{id} - Update todo
- DELETE /api/todos/{id} - Delete todo

### 4. Frontend Architecture

**Decision**: Next.js App Router with client-server component separation
**Rationale**: Latest Next.js pattern with better performance and SEO
**Structure**:
- Server components for data fetching
- Client components for interactivity
- Component library for reusability

### 5. State Management

**Decision**: Use React state for UI state, API calls for data persistence
**Rationale**: Simple approach that works well with Next.js App Router
**Consideration**: May add Zustand or Context if complexity increases

## Open Questions (Need Clarification)

1. **UI Framework Preference**: Should we use a component library like Shadcn/UI or Material UI, or build custom components?

2. **Deployment Configuration**: What are the specific hosting and deployment requirements for production?

3. **Testing Strategy**: What level of test coverage is expected (unit, integration, e2e)?

4. **Environment Management**: How should environment variables be managed across dev/staging/prod?

## Technology Stack Confirmation

- **Backend**: Python FastAPI with SQLModel ORM
- **Frontend**: Next.js 14+ with App Router
- **Database**: Neon PostgreSQL
- **Authentication**: Better Auth with JWT
- **Styling**: Tailwind CSS
- **Type Safety**: TypeScript for frontend

## Next Steps

1. Begin backend model implementation
2. Set up database connection and migration
3. Implement authentication endpoints
4. Create API endpoints for todos
5. Develop frontend components and pages