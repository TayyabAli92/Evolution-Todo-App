# Tasks: UI Login/Signup Fix

**Feature**: Fix login/signup UI and header username display without changing backend auth logic.
**Branch**: `1-ui-login-signup-fix` | **Date**: 2026-01-31 | **Plan**: [link](./plan.md)

## Dependencies

- User Story 1 (P1) - Signup UI Enhancement: Foundation for better UX
- User Story 2 (P2) - Login State Management: Depends on existing auth system
- User Story 3 (P3) - Header Display Logic: Depends on US2 for username availability

## Parallel Execution Examples

- T009 [P] [US1] and T010 [P] [US1]: Can run simultaneously as they modify different aspects of signup UI (layout and password toggles)
- T015 [P] [US3] and T016 [P] [US3]: Can run simultaneously as they address different header states (logged in and logged out)

## Implementation Strategy

Focus on frontend-only changes: Update signup form UI first, then enhance login state management, finally update header display logic. Implement incrementally with each user story being independently testable.

---

## Phase 1: Setup

- [X] T001 Verify signup page file exists at `frontend/src/app/auth/register/page.tsx`
- [X] T002 Verify login page file exists at `frontend/src/app/auth/login/page.tsx`
- [X] T003 Verify header component file exists at `frontend/src/components/Header.tsx`
- [X] T004 Examine existing auth context in `frontend/src/context/AuthContext.tsx`
- [X] T005 Verify required dependencies are available (Heroicons for eye icons)

## Phase 2: Foundational Tasks

- [X] T006 Locate and examine current signup form layout in `frontend/src/app/auth/register/page.tsx`
- [X] T007 Locate and examine current login form in `frontend/src/app/auth/login/page.tsx`
- [X] T008 Locate and examine current header component structure in `frontend/src/components/Header.tsx`

## Phase 3: [US1] Signup UI Enhancement

Goal: Create a compact, user-friendly signup form with password visibility toggles.

Independent Test: Visiting the signup page shows a compact form with username, email, password, and confirm password fields, each with a visibility toggle icon.

### Implementation Tasks

- [X] T009 [P] [US1] Update signup form layout in `frontend/src/app/auth/register/page.tsx` to be more compact and centered
- [X] T010 [P] [US1] Add password visibility toggle functionality to password fields in `frontend/src/app/auth/register/page.tsx`
- [X] T011 [US1] Ensure only required fields (username, email, password, confirm password) are present in `frontend/src/app/auth/register/page.tsx`
- [X] T012 [US1] Add eye icon components for password visibility toggles in `frontend/src/app/auth/register/page.tsx`
- [X] T013 [US1] Implement state management for password visibility in `frontend/src/app/auth/register/page.tsx`
- [X] T014 [US1] Test responsive design of updated signup form

## Phase 4: [US2] Login State Management

Goal: Store username in auth state after successful login/signup and clear on logout.

Independent Test: After successful login/signup, the username is available in the auth state; after logout, it's cleared.

### Implementation Tasks

- [X] T015 [US2] Update auth context to store username after successful login in `frontend/src/context/AuthContext.tsx`
- [X] T016 [US2] Update auth context to store username after successful signup in `frontend/src/context/AuthContext.tsx`
- [X] T017 [US2] Update auth context to clear username on logout in `frontend/src/context/AuthContext.tsx`
- [X] T018 [US2] Verify login page stores username in auth state after successful login
- [X] T019 [US2] Verify signup page stores username in auth state after successful signup

## Phase 5: [US3] Header Display Logic

Goal: Update header to show username when logged in and hide/show login/signup buttons appropriately.

Independent Test: When logged in, header shows username; when logged out, login/signup buttons are visible.

### Implementation Tasks

- [X] T020 [US3] Update header component to access username from auth state in `frontend/src/components/Header.tsx`
- [X] T021 [P] [US3] Implement logic to show username when user is logged in `frontend/src/components/Header.tsx`
- [X] T022 [P] [US3] Implement logic to hide login/signup buttons when user is logged in `frontend/src/components/Header.tsx`
- [X] T023 [US3] Implement logic to show login/signup buttons when user is not logged in `frontend/src/components/Header.tsx`
- [X] T024 [US3] Ensure username is removed from header on logout in `frontend/src/components/Header.tsx`

## Phase 6: Integration & Testing

- [X] T025 Test complete signup flow with new UI and header updates
- [X] T026 Test complete login flow with header updates
- [X] T027 Test logout functionality with header updates
- [X] T028 Verify no backend changes were made during implementation
- [X] T029 Test responsive behavior of signup form on different screen sizes
- [X] T030 Final validation: All signup/login/header functionality works as specified

## Phase 7: Polish & Cross-Cutting Concerns

- [X] T031 Add any missing accessibility attributes to password toggle buttons
- [X] T032 Ensure proper error handling for username retrieval/display
- [X] T033 Clean up any temporary debugging code or comments
- [X] T034 Verify all changes are frontend-only with no backend modifications
- [X] T035 Final validation: Signup form is compact, password toggles work, header shows username appropriately