# Implementation Plan: Todo Application — Master Execution Plan

**Branch**: `001-system-spec` | **Date**: 2026-01-09 | **Spec**: specs/001-system-spec/spec.md
**Input**: Feature specification from `/specs/001-system-spec/spec.md`

## Summary

Produce an implementation-ready master plan for the Todo application monorepo that:
- Codifies the stack (Next.js App Router + FastAPI + SQLModel + Neon Postgres)
- Defines the authentication and authorization model (Better Auth JWT + per-user isolation)
- Defines a phased execution roadmap that can be converted into tasks and implemented by agents

## Technical Context

**Language/Version**: TypeScript (Node.js LTS) + Python 3.12
**Primary Dependencies**: Next.js 16+ (App Router) + FastAPI + SQLModel
**Storage**: Neon Serverless PostgreSQL
**Authentication**: Better Auth with JWT tokens
**Testing**: pytest (backend) + Jest/React Testing Library (frontend) + Playwright (E2E)
**Target Platform**: Web (browser UI + HTTP API)
**Project Type**: web application (monorepo: `frontend/` + `backend/`)
**Performance Goals**: Responsive UI interactions; API suitable for interactive CRUD usage (no batch workloads)
**Constraints**: All non-public endpoints require Authorization: Bearer <JWT>; all data is user-scoped
**Scale/Scope**: Multi-user Todo app supporting basic → intermediate → advanced features per constitution

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] SDD workflow enforced (Spec → Plan → Tasks → Implement)
- [x] Authentication mandatory (Better Auth JWT required)
- [x] Data isolation required (all CRUD operations scoped to authenticated user)
- [x] Monorepo integrity (frontend Next.js App Router, backend FastAPI)
- [x] Persistent DB only (Neon PostgreSQL is source of truth)
- [x] Agentic dev stack (work executed via .claude/agents and .claude/skills)

## Project Structure

### Documentation (this feature)
```text
specs/001-system-spec/
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (/sp.plan command)
├── data-model.md        # Phase 1 output (/sp.plan command)
├── quickstart.md        # Phase 1 output (/sp.plan command)
├── contracts/           # Phase 1 output (/sp.plan command)
└── tasks.md             # Phase 2 output (/sp.tasks command - NOT created by /sp.plan)
```

### Source Code (repository root)
```text
backend/
├── CLAUDE.md
└── src/
    ├── api/
    ├── models/
    ├── services/
    ├── security/
    ├── core/
    └── main.py

frontend/
├── CLAUDE.md
└── src/
    ├── app/
    ├── components/
    ├── lib/
    └── types/

specs/
├── overview.md
├── architecture.md
├── features/
├── api/
├── database/
└── ui/

history/
├── adr/
└── prompts/

docker-compose.yml
README.md
```

**Structure Decision**: Use the web application monorepo layout with isolated `frontend/` and `backend/` apps. Specs remain the source of truth in `specs/`.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |

## Execution Phases (Master)

This plan operationalizes the master execution phases for implementing the Todo application.

### Phase 0 — Project Bootstrapping
**Primary agent**: coordinator
**Supporting agents**: None
**Required skills**: sp.plan, sp.specify, sp.adr
**Outcome**: Monorepo structure, governance, agents/skills registry ready for subsequent phases.
**Deliverables**:
- Repository structure established
- Development environment configured
- Initial documentation created
- Agent registry initialized
**Validation criteria**: All required directories exist and basic project files are in place.

### Phase 1 — Authentication & User System
**Primary agent**: api-security-validator
**Supporting agents**: backend-architect, frontend-developer
**Required skills**: better-auth-integration, jwt-handler, session-manager, backend-security-enforcer
**Outcome**: Better Auth integrated in frontend; backend JWT verification; user isolation enforced.
**Deliverables**:
- Better Auth configuration in backend
- JWT middleware implementation
- User context extraction from tokens
- Frontend authentication utilities
- Authentication middleware for route protection
**Validation criteria**: Users can register/login, tokens are properly validated, and authentication is enforced on protected routes.

### Phase 2 — Database & Persistence
**Primary agent**: backend-architect
**Supporting agents**: api-security-validator
**Required skills**: sqlmodel-migration, neon-config, sqlmodel-generator
**Outcome**: SQLModel models, Neon connectivity, migrations strategy.
**Deliverables**:
- Task and Category SQLModel definitions
- Database engine and session management
- Migration configuration and strategy
- Database connection pooling
**Validation criteria**: Models properly defined with relationships, database connections work, migrations can be applied.

### Phase 3 — Backend API
**Primary agent**: backend-architect
**Supporting agents**: api-security-validator
**Required skills**: fastapi-router, validation-middleware, backend-security-enforcer
**Outcome**: Secure REST API implementing the stable contract.
**Deliverables**:
- Task CRUD endpoints (create, read, update, delete, complete)
- Category management endpoints
- Health check endpoints
- Error handling and response formatting
- Authorization middleware for user isolation
**Validation criteria**: All API endpoints follow the contract, proper authentication/authorization is enforced, and data isolation works correctly.

### Phase 4 — Frontend Application Structure
**Primary agent**: frontend-developer
**Supporting agents**: None
**Required skills**: context7, ide, nextjs-components, react-components
**Outcome**: Next.js App Router structure with authentication flow and basic UI components.
**Deliverables**:
- App Router page structure
- Main layout with navigation
- Authentication pages (login, signup)
- Core UI components (task list, forms, etc.)
- API client for backend communication
**Validation criteria**: Pages route correctly, authentication flow works, and basic UI components render properly.

### Phase 5 — Feature Integration
**Primary agent**: frontend-developer
**Supporting agents**: backend-architect
**Required skills**: context7, ide, nextjs-components, fastapi-validator
**Outcome**: Frontend connected to backend with full task management functionality.
**Deliverables**:
- Task creation, editing, and deletion UI
- Task completion toggling
- Category assignment and management
- Error handling and loading states
- Real-time data synchronization
**Validation criteria**: Full CRUD operations work end-to-end, data persists correctly, and user isolation is maintained.

### Phase 6 — Advanced Features Implementation
**Primary agent**: backend-architect
**Supporting agents**: frontend-developer
**Required skills**: fastapi-router, backend-security-enforcer, nextjs-components
**Outcome**: Recurrence, due dates/reminders, advanced filtering & sorting capabilities.
**Deliverables**:
- Recurring task implementation with RRULE support
- Due date and reminder functionality
- Advanced search and filtering
- Priority and category enhancements
**Validation criteria**: Advanced features work correctly, maintain data integrity, and follow security requirements.

### Phase 7 — UI/UX Enhancement
**Primary agent**: frontend-developer
**Supporting agents**: None
**Required skills**: react-components, styling-system, context7
**Outcome**: Premium UI/UX with modern design patterns, responsive layouts, and intuitive interactions.
**Deliverables**:
- Premium visual design implementation
- Responsive layout optimization
- Performance enhancements
- Accessibility improvements
- Smooth animations and transitions
**Validation criteria**: Application meets VIP UI/UX standards, responsive on all devices, and provides excellent user experience.

### Phase 8 — Testing & Quality Assurance
**Primary agent**: test-runner
**Supporting agents**: coordinator
**Required skills**: api-tester, ui-tester, unit-tester, integration-tester
**Outcome**: API tests, UI tests, auth hardening checks, baseline performance verification.
**Deliverables**:
- Unit tests for backend services
- Integration tests for API endpoints
- UI component tests
- End-to-end tests for user flows
- Performance and security tests
**Validation criteria**: All tests pass, security requirements are validated, and performance benchmarks are met.

### Phase 9 — Deployment & Production Readiness
**Primary agent**: coordinator
**Supporting agents**: backend-architect, frontend-developer
**Required skills**: sp.phr, sp.adr, sp.analyze
**Outcome**: Production-ready deployment configuration and operational procedures.
**Deliverables**:
- Docker configuration for containerization
- Environment configuration management
- Production deployment scripts
- Monitoring and logging setup
- Documentation for operations
**Validation criteria**: Application can be deployed successfully, monitoring is in place, and operational procedures are documented.

## Phase Dependencies & Execution Order

### Phase Dependencies
- Phase 0 → Phase 1 → Phase 2 → Phase 3 → Phase 4 → Phase 5 → Phase 6 → Phase 7 → Phase 8 → Phase 9

### Critical Path
- Authentication system (Phase 1) is required before any user data operations
- Database models (Phase 2) are required before API endpoints (Phase 3)
- Backend API (Phase 3) is required before frontend integration (Phase 5)

### Parallel Opportunities
- UI/UX design work (Phase 7) can begin after basic structure is in place (Phase 4)
- Testing (Phase 8) can start incrementally after each feature implementation
- Documentation can be created throughout all phases