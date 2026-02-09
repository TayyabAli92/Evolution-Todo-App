# Agentic Implementation Contract

## Overview
This document maps each feature and file to specific agents and skills responsible for implementation, ensuring coordinated execution of the development process using Claude Code's agentic capabilities.

## Agent & Skill Assignments

### Coordinator Agent
**Primary Responsibility**: Overall project orchestration, SDD phase coordination, cross-artifact integrity
**Skills Used**: `sp.plan`, `sp.adr`, `sp.specify`, `sp.tasks`, `sp.phr`, `sp.analyze`, `sp.checklist`

**Assigned Artifacts**:
- `.specify/memory/constitution.md` - Project principles and governance
- `specs/architecture.md` - Architecture overview
- `specs/overview.md` - Project overview
- `specs/001-system-spec/plan.md` - Implementation planning
- `specs/001-system-spec/tasks.md` - Task breakdown
- `history/prompts/**` - Prompt history records
- `history/adr/**` - Architecture decision records

### Backend Architect Agent
**Primary Responsibility**: FastAPI backend implementation, SQLModel database schemas, server-side business logic
**Skills Used**: `backend-security-enforcer`, `fastapi-validator`, `sqlmodel-migration`, `neon-config`, `sqlmodel-generator`, `fastapi-router`, `validation-middleware`

**Assigned Artifacts**:
- `backend/src/main.py` - FastAPI application entry point
- `backend/src/auth_config.py` - Better Auth configuration
- `backend/src/api/v1/tasks.py` - Task CRUD endpoints
- `backend/src/api/v1/categories.py` - Category management endpoints
- `backend/src/api/v1/auth.py` - Authentication endpoints
- `backend/src/models/task.py` - Task SQLModel definition
- `backend/src/models/category.py` - Category SQLModel definition
- `backend/src/models/user.py` - User model (if needed separately)
- `backend/src/security/jwt.py` - JWT validation middleware
- `backend/src/security/authorization.py` - User ownership verification
- `backend/src/services/task_service.py` - Task business logic
- `backend/src/services/category_service.py` - Category business logic
- `backend/src/db/session.py` - Database session management
- `backend/src/core/config.py` - Backend configuration
- `backend/requirements.txt` - Python dependencies
- `alembic/**` - Database migration files

### API Security Validator Agent
**Primary Responsibility**: Authentication and authorization implementation, JWT security protocols, security validation
**Skills Used**: `better-auth-integration`, `jwt-handler`, `session-manager`, `api-security-validator`

**Assigned Artifacts**:
- `backend/src/auth_config.py` - Better Auth configuration
- `backend/src/security/jwt.py` - JWT validation middleware
- `backend/src/security/authorization.py` - User ownership verification
- `backend/src/security/middleware.py` - Security middleware
- `frontend/middleware.ts` - Frontend authentication middleware
- `backend/src/api/v1/auth.py` - Authentication endpoints
- Security validation for all API endpoints

### Frontend Developer Agent
**Primary Responsibility**: Next.js frontend implementation, UI components, client-side logic, user experience
**Skills Used**: `context7`, `ide`, `nextjs-components`, `react-components`, `styling-system`

**Assigned Artifacts**:
- `frontend/src/app/layout.tsx` - Main application layout
- `frontend/src/app/page.tsx` - Landing page
- `frontend/src/app/dashboard/page.tsx` - Dashboard page
- `frontend/src/app/tasks/[id]/page.tsx` - Task detail page
- `frontend/src/app/categories/page.tsx` - Category management page
- `frontend/src/app/settings/page.tsx` - Settings page
- `frontend/src/app/sign-in/page.tsx` - Sign-in page
- `frontend/src/app/sign-up/page.tsx` - Sign-up page
- `frontend/src/components/task-list.tsx` - Task list component
- `frontend/src/components/task-item.tsx` - Task item component
- `frontend/src/components/task-form.tsx` - Task form component
- `frontend/src/components/category-selector.tsx` - Category selector component
- `frontend/src/components/navigation-sidebar.tsx` - Navigation sidebar
- `frontend/src/components/breadcrumb-navigation.tsx` - Breadcrumb navigation
- `frontend/src/components/loading-indicator.tsx` - Loading indicator
- `frontend/src/components/toast-notifications.tsx` - Toast notifications
- `frontend/src/components/modal-dialog.tsx` - Modal dialog
- `frontend/src/components/search-input.tsx` - Search input
- `frontend/src/components/filter-controls.tsx` - Filter controls
- `frontend/src/ui/**` - UI component library
- `frontend/src/styles/globals.css` - Global styles
- `frontend/src/styles/theme.css` - Theme configuration
- `frontend/package.json` - Frontend dependencies
- `frontend/tsconfig.json` - TypeScript configuration
- `frontend/middleware.ts` - Authentication middleware

### Test Runner Agent
**Primary Responsibility**: Testing implementation, quality assurance, validation
**Skills Used**: `api-tester`, `ui-tester`, `unit-tester`, `integration-tester`

**Assigned Artifacts**:
- `backend/tests/api/test_tasks.py` - Task API tests
- `backend/tests/api/test_categories.py` - Category API tests
- `backend/tests/api/test_auth.py` - Authentication tests
- `backend/tests/unit/test_models.py` - Model unit tests
- `backend/tests/unit/test_services.py` - Service unit tests
- `frontend/tests/components/task-list.test.tsx` - Task list component tests
- `frontend/tests/components/task-form.test.tsx` - Task form component tests
- `frontend/tests/e2e/dashboard.test.ts` - Dashboard end-to-end tests
- `frontend/tests/e2e/auth-flow.test.ts` - Authentication flow tests

## Implementation Sequence & Dependencies

### Phase 1: Foundation Setup (Coordinator)
1. Initialize monorepo structure
2. Set up project configuration files
3. Configure development environment
4. Create basic directory structures

### Phase 2: Backend Infrastructure (Backend Architect)
1. Implement database models and schema
2. Set up SQLModel and Neon PostgreSQL connection
3. Create initial API structure
4. Implement basic CRUD operations

### Phase 3: Security Layer (API Security Validator)
1. Implement Better Auth configuration
2. Create JWT middleware
3. Implement user ownership verification
4. Secure all API endpoints

### Phase 4: API Development (Backend Architect)
1. Build task CRUD endpoints
2. Implement category endpoints
3. Add advanced feature endpoints (recurrence, due dates)
4. Implement search and filtering endpoints

### Phase 5: Frontend Structure (Frontend Developer)
1. Create Next.js App Router structure
2. Implement basic layout and navigation
3. Build core UI components
4. Create authentication flow

### Phase 6: Feature Integration (Frontend Developer + Backend Architect)
1. Connect frontend to backend APIs
2. Implement task management UI
3. Add category management UI
4. Implement advanced features (recurrence, due dates)

### Phase 7: UI/UX Enhancement (Frontend Developer)
1. Apply premium design standards
2. Optimize for responsiveness
3. Implement advanced UI patterns
4. Add animations and micro-interactions

### Phase 8: Integration Testing (Test Runner)
1. End-to-end testing
2. Security validation
3. Performance testing
4. Cross-browser compatibility testing

## Skill Descriptions

### Backend-Specific Skills
- `backend-security-enforcer`: Validates security implementations in backend code
- `sqlmodel-migration`: Handles SQLModel database migrations
- `neon-config`: Configures Neon PostgreSQL connections
- `sqlmodel-generator`: Generates SQLModel models
- `fastapi-router`: Creates FastAPI route structures
- `validation-middleware`: Implements request validation middleware

### Frontend-Specific Skills
- `nextjs-components`: Builds Next.js specific components
- `react-components`: Creates React component structures
- `styling-system`: Implements consistent styling systems
- `context7`: Provides framework-specific documentation and examples

### Security-Specific Skills
- `better-auth-integration`: Integrates Better Auth authentication
- `jwt-handler`: Manages JWT token operations
- `session-manager`: Handles session management
- `api-security-validator`: Validates API security implementations

### Coordination Skills
- `sp.plan`: Creates implementation plans
- `sp.adr`: Documents architectural decisions
- `sp.specify`: Manages specification creation
- `sp.tasks`: Generates development tasks
- `sp.phr`: Creates prompt history records
- `sp.analyze`: Performs cross-artifact analysis
- `sp.checklist`: Generates validation checklists

## Quality Assurance Protocols

### Code Review Process
1. Each agent implements their assigned artifacts
2. Coordinator reviews cross-dependencies
3. Security validator audits all authentication/authorization code
4. Test runner validates all implementations

### Testing Requirements
1. All API endpoints must have security validation
2. All user data access must be tested for proper isolation
3. All UI components must be tested for accessibility
4. All features must have both unit and integration tests

### Deployment Readiness
1. All security requirements validated
2. All tests passing
3. Performance benchmarks met
4. Cross-browser compatibility verified