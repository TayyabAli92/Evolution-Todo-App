---
description: "Task list for 001-system-spec implementation"
---

# Tasks: Todo Application — Master Execution Plan

**Input**: Design documents from `/specs/001-system-spec/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/, quickstart.md

**Tests**: Not requested in the feature specification for this phase. (Tests will be added in later feature tasks where explicitly required.)

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- All tasks include exact file paths

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Establish baseline monorepo app scaffolds and tooling.

- [X] T001 Create baseline directories per plan in backend/src/ and frontend/src/
- [X] T002 [P] Initialize frontend Next.js app in frontend/ (package.json, app router skeleton)
- [X] T003 [P] Initialize backend FastAPI app in backend/ (requirements.txt and src/main.py)
- [X] T004 [P] Add repo-level environment example file(s) (e.g., .env.example) and document required vars in README.md
- [X] T005 [P] Populate empty spec files at specs/overview.md and specs/architecture.md from specs/001-system-spec/* artifacts
- [X] T006 [P] Populate empty API/database/UI spec placeholders in specs/api/rest-endpoints.md, specs/database/schema.md, specs/ui/components.md, specs/ui/pages.md (derive from specs/001-system-spec/contracts/rest.md and data-model.md)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story implementation can be validated end-to-end.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [X] T007 Define shared environment configuration rules in backend/src/core/settings.py and frontend/src/lib/env.ts
- [X] T008 Implement backend Neon connection + session management in backend/src/db/engine.py and backend/src/db/session.py
- [X] T009 Implement SQLModel base + metadata initialization in backend/src/models/__init__.py
- [X] T010 Implement backend JWT verification dependency in backend/src/security/auth.py (Authorization: Bearer <JWT>, 401 on failure)
- [X] T011 Implement backend request-scoped user context extraction in backend/src/security/current_user.py (derive user_id from token claims)
- [X] T012 Implement FastAPI app bootstrap and router mounting in backend/src/main.py
- [X] T013 Implement consistent API error responses and exception handling in backend/src/api/errors.py
- [X] T014 Implement API version/root router structure in backend/src/api/router.py
- [X] T015 Create backend health endpoint in backend/src/api/health.py (kept public if needed) and wire into backend/src/api/router.py
- [X] T016 Implement frontend auth integration entrypoint in frontend/src/lib/auth.ts (Better Auth wiring per project skill)
- [X] T017 Implement Next.js middleware route protection in frontend/middleware.ts (redirect unauthenticated users away from protected pages)
- [X] T018 Implement frontend-to-backend API client wrapper in frontend/src/lib/api-client.ts (adds Authorization header)

**Checkpoint**: Foundation ready — subsequent stories can be executed incrementally.

---

## Phase 3: User Story 1 — Project Initialization (Priority: P1) 🎯 MVP

**Goal**: Establish a coherent, agent-executable system baseline (docs + scaffolds + agent mapping) that enables further feature work.

**Independent Test**:
- Running `ls specs/` shows all top-level spec files populated (not empty)
- `specs/001-system-spec/*` contains plan/research/data-model/contracts/quickstart
- `CLAUDE.md` reflects the active tech stack from the plan

### Implementation for User Story 1

- [ ] T019 [P] [US1] Ensure specs/overview.md includes system purpose, agentic philosophy, and orchestration role
- [ ] T020 [P] [US1] Ensure specs/architecture.md documents monorepo layout and agent/skill cooperation model
- [ ] T021 [P] [US1] Ensure specs/api/rest-endpoints.md matches specs/001-system-spec/contracts/rest.md and includes auth + error behavior
- [ ] T022 [P] [US1] Ensure specs/database/schema.md matches specs/001-system-spec/data-model.md with ownership constraints
- [ ] T023 [P] [US1] Ensure specs/ui/pages.md and specs/ui/components.md cover auth pages + task dashboard baseline
- [ ] T024 [US1] Validate that .claude/agents and .claude/skills references in specs are correct and consistent across all docs

**Checkpoint**: Documentation and governance are complete enough to generate feature tasks.

---

## Phase 4: User Story 2 — Task Management Flow (Priority: P1)

**Goal**: Enable authenticated users to create, list, update, delete, and mark complete tasks with strict per-user isolation.

**Independent Test**:
- With a valid JWT, a user can create a task and see it in their list
- Without a JWT, any call to task endpoints returns 401
- A user cannot access another user's tasks even if they guess IDs

### Implementation for User Story 2

- [X] T025 [P] [US2] Implement SQLModel Task model in backend/src/models/task.py (includes user_id and required fields)
- [X] T026 [P] [US2] Implement SQLModel Category model in backend/src/models/category.py (optional linkage for later stories)
- [X] T027 [US2] Implement DB initialization/migration entrypoint in backend/src/db/migrations/README.md (document strategy and commands)
- [X] T028 [US2] Implement Task service with user-scoped queries in backend/src/services/tasks.py
- [X] T029 [US2] Implement task REST routes in backend/src/api/tasks.py for GET/POST /api/{user_id}/tasks
- [X] T030 [US2] Implement task detail routes in backend/src/api/task_detail.py for GET/PUT/DELETE /api/{user_id}/tasks/{id}
- [X] T031 [US2] Implement task complete route in backend/src/api/task_complete.py for PATCH /api/{user_id}/tasks/{id}/complete
- [X] T032 [US2] Ensure all task routes enforce user_id path matching authenticated user_id in backend/src/security/authorization.py
- [X] T033 [US2] Implement frontend protected dashboard page in frontend/src/app/dashboard/page.tsx
- [X] T034 [P] [US2] Implement frontend task list component in frontend/src/components/task-list.tsx
- [X] T035 [P] [US2] Implement frontend task create form in frontend/src/components/task-create-form.tsx
- [X] T036 [P] [US2] Implement frontend task edit form in frontend/src/components/task-edit-form.tsx
- [X] T037 [US2] Wire frontend CRUD actions to backend via frontend/src/lib/api-client.ts and route handlers under frontend/src/app/api/proxy/

**Checkpoint**: CRUD flow works end-to-end for one user and is isolated across users.

---

## Phase 5: User Story 3 — Authentication & Security (Priority: P1)

**Goal**: Implement secure authentication and data isolation so that user tasks remain private and inaccessible to other users.

**Independent Test**:
- An authenticated user attempting to access another user's data receives 403 Forbidden
- An unauthenticated user attempting to access protected endpoints receives 401 Unauthorized

### Implementation for User Story 3

- [X] T038 [P] [US3] Implement Better Auth configuration in backend/src/auth_config.py (JWT settings and session management)
- [X] T039 [P] [US3] Enhance JWT validation middleware in backend/src/security/auth.py (ensure proper token verification)
- [X] T040 [US3] Implement comprehensive authorization checks in backend/src/security/authorization.py (user ownership verification)
- [X] T041 [P] [US3] Update frontend authentication utilities in frontend/src/lib/auth.ts (secure token handling)
- [X] T042 [US3] Enhance API client authentication in frontend/src/lib/api-client.ts (proper header inclusion and error handling)
- [X] T043 [US3] Implement cross-user access prevention tests to validate 403 responses for unauthorized access attempts

**Checkpoint**: Authentication and data isolation are properly enforced throughout the application.

---

## Phase 6: User Story 4 — Premium UI/UX Experience (Priority: P1)

**Goal**: Provide a premium, responsive, and intuitive interface that works efficiently across all devices.

**Independent Test**:
- Users on any device interact with the application with smooth UI and premium visual design
- Common tasks have intuitive and efficient workflows

### Implementation for User Story 4

- [X] T044 [P] [US4] Implement responsive layout in frontend/src/app/layout.tsx (mobile-first design with breakpoints)
- [X] T045 [P] [US4] Enhance dashboard page with premium design in frontend/src/app/dashboard/page.tsx (card-based UI, visual hierarchy)
- [X] T046 [P] [US4] Improve task list component with premium UI in frontend/src/components/task-list.tsx (animations, hover states)
- [X] T047 [P] [US4] Enhance task forms with premium UX in frontend/src/components/task-create-form.tsx and task-edit-form.tsx (validation feedback, loading states)
- [X] T048 [US4] Implement responsive category selector in frontend/src/components/category-selector.tsx (touch-friendly interactions)
- [X] T049 [P] [US4] Add premium styling system in frontend/src/styles/globals.css (design tokens, consistent spacing)
- [X] T050 [US4] Implement accessibility features throughout UI components (keyboard navigation, ARIA labels)
- [X] T051 [US4] Add performance optimizations (lazy loading, code splitting) for improved load times

**Checkpoint**: Application meets VIP UI/UX standards with responsive design and premium experience.

---

## Phase 7: Intermediate Features Implementation

**Goal**: Add intermediate features including priorities, categories, search, filter, and sort capabilities.

### Implementation for Intermediate Features

- [X] T052 [P] Update Task model to include priority field in backend/src/models/task.py
- [X] T053 [P] Update Task service to handle priority operations in backend/src/services/tasks.py
- [X] T054 [P] Update task endpoints to support priority operations in backend/src/api/tasks.py
- [X] T055 [P] Enhance task forms to include priority selection in frontend/src/components/task-create-form.tsx and task-edit-form.tsx
- [X] T056 [P] Add search functionality in backend/src/services/tasks.py and backend/src/api/tasks.py
- [X] T057 [P] Add filtering and sorting capabilities in backend/src/services/tasks.py and backend/src/api/tasks.py
- [X] T058 [P] Update task list component with search, filter, and sort UI in frontend/src/components/task-list.tsx

**Checkpoint**: Intermediate features are implemented and integrated into the UI.

---

## Phase 8: Advanced Features Implementation

**Goal**: Add advanced features including recurring tasks, due dates, and reminders.

### Implementation for Advanced Features

- [X] T059 [P] Update Task model to include due_date and recurrence_rule fields in backend/src/models/task.py
- [X] T060 [P] Implement recurring task logic in backend/src/services/tasks.py
- [X] T061 [P] Add due date and reminder functionality in backend/src/services/tasks.py
- [X] T062 [P] Update task endpoints to support advanced features in backend/src/api/tasks.py
- [X] T063 [P] Enhance task forms to include advanced feature inputs in frontend/src/components/task-create-form.tsx and task-edit-form.tsx

**Checkpoint**: Advanced features are implemented and integrated into the UI.

---

## Phase N: Polish & Cross-Cutting Concerns

- [X] T064 Add consistent logging fields for user-scoped operations in backend/src/core/logging.py
- [X] T065 Ensure all secrets are sourced from environment variables (no hardcoding) across backend/src/ and frontend/src/
- [X] T066 Update README.md to include how to run backend and frontend locally
- [X] T067 Implement comprehensive error handling and user-friendly error messages
- [X] T068 Add input validation and sanitization across all endpoints
- [X] T069 Implement rate limiting for API endpoints to prevent abuse
- [X] T070 Add monitoring and metrics collection for production readiness

---

## Dependencies & Execution Order

### Phase Dependencies

- Setup (Phase 1) → Foundational (Phase 2) → US1 (Phase 3) → US2 (Phase 4) → US3 (Phase 5) → US4 (Phase 6) → Intermediate Features (Phase 7) → Advanced Features (Phase 8) → Polish

### User Story Dependencies

- **US1**: Depends on Phase 1 + Phase 2
- **US2**: Depends on Phase 1 + Phase 2 (and benefits from US1 doc completion)
- **US3**: Depends on Phase 1 + Phase 2 + US2 (authentication foundation needed)
- **US4**: Depends on Phase 1 + Phase 2 + US2 (basic UI structure needed)

---

## Parallel Example

```text
Parallel candidates:
- T002 (frontend init), T003 (backend init), T004 (env docs), T005 (overview/arch), T006 (api/db/ui specs) in Phase 1
- Within US2: T033–T036 can run in parallel after backend endpoints exist
- Within US4: T044–T048 can run in parallel after basic UI structure exists
```

---

## Implementation Strategy

### MVP First (US1 only)

1. Complete Phase 1 + Phase 2
2. Complete Phase 3 (US1)
3. STOP and validate specs completeness + agent mapping consistency

### Incremental Delivery

1. Foundation complete
2. Add US1 docs → validate
3. Add US2 CRUD flow → validate isolation
4. Add US3 security → validate authentication
5. Add US4 UI/UX → validate experience
6. Proceed to intermediate and advanced features