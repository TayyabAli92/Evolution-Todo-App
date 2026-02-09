# Tasks: Fix Registration Validation Error

**Feature**: Fix Registration Validation Error
**Branch**: `5-restore-todo-ui`
**Generated**: 2026-01-31
**Spec**: [/specs/5-restore-todo-ui/spec.md](../specs/5-restore-todo-ui/spec.md)

## Implementation Strategy

**MVP Scope**: Fix the 400 "Validation failed" error on POST /api/v1/auth/register to ensure successful user registration.

**Delivery Approach**: Focus on the specific validation issue between frontend payload and backend schema requirements.

---

## Phase 1: Setup (Project Initialization)

- [x] T001 Identify current registration flow in frontend
- [x] T002 Locate registration API endpoint in backend
- [x] T003 Examine UserCreate Pydantic schema in backend

## Phase 2: Foundational (Root Cause Analysis)

- [x] T004 [P] Analyze current registration payload structure from frontend
- [x] T005 [P] Compare payload fields with backend UserCreate schema requirements
- [x] T006 [P] Identify specific field causing validation failure
- [x] T007 [P] Document current username generation logic
- [x] T008 [P] Document current handling of optional fields (first_name, last_name)

---

## Phase 3: Registration Validation Fix (Priority: P1)

**Goal**: Fix 400 "Validation failed" error by ensuring frontend payload matches backend schema requirements.

**Independent Test Criteria**: Registration requests return 200 success instead of 400 validation errors.

### Registration Fix Implementation Tasks:

- [x] T009 [US1] Update registration page to send null for optional fields instead of empty strings in src/app/auth/register/page.tsx
- [x] T010 [US1] Improve username generation logic with safe fallbacks in src/app/auth/register/page.tsx
- [x] T011 [US1] Ensure username is properly validated before sending in src/app/auth/register/page.tsx
- [x] T012 [US1] Verify first_name and last_name are sent as null when not provided in src/app/auth/register/page.tsx
- [x] T013 [US1] Update API client registration method to handle edge cases in src/lib/api.ts
- [x] T014 [US1] Test registration flow to confirm 200 response
- [x] T015 [US1] Verify user is created successfully in the database

---

## Phase 4: Polish & Cross-Cutting Concerns

- [x] T016 [P] Add error handling for registration edge cases
- [x] T017 [P] Verify registration error messages are properly displayed to user
- [x] T018 [P] Test registration with various input formats
- [x] T019 [P] Final validation of successful registration flow

---

## Dependencies

- **Phase 3 (Registration Fix) depends on**: Foundational tasks (T004-T008)

## Parallel Execution Opportunities

- T004-T008 (foundational analysis) can run in parallel [P tasks]
- T009-T012 (frontend fixes) can run in parallel [P tasks within US1]

## MVP Scope

**Core MVP**: Tasks T001-T015 (Phase 1, 2, and 3) - This delivers successful registration flow with 200 responses instead of validation errors.