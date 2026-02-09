# Tasks: Frontend Fix Execution for Todo App

**Feature**: Fix frontend rendering issues so the Todo App works correctly after login, with Dashboard, Header, Footer, and Home page fully visible. No backend changes allowed.

**Branch**: `5-restore-todo-ui` | **Date**: 2026-01-22 | **Plan**: [link](./plan.md)

## Dependencies

- User Story 1 (P1) - Complete App Layout After Login: Foundation for all other stories
- User Story 2 (P2) - Home Page Content Visibility: Independent
- User Story 3 (P3) - Navigation Stability: Depends on US1
- User Story 4 (P4) - App Crash Prevention: Foundation for all other stories

## Parallel Execution Examples

- T009 [P] [US1] and T010 [P] [US1]: Can run simultaneously as they modify different components (Header and Footer)
- T015 [P] [US2] and T016 [P] [US2]: Can run simultaneously as they fix different sections of Home page
- T021 [P] [US3] and T022 [P] [US3]: Can run simultaneously as they address different navigation elements

## Implementation Strategy

Focus on foundational fixes first: Address root layout and authentication UI conditions before specific page fixes. Implement layout stability and proper component structure as MVP, then enhance individual pages. Deliver incrementally with each user story being independently testable.

---

## Phase 1: Setup

- [x] T001 Verify frontend directory structure exists in `app/`
- [x] T002 Verify Next.js App Router structure exists in `app/layout.tsx`, `app/page.tsx`, `app/dashboard/page.tsx`
- [x] T003 Verify required dependencies are installed (React, Next.js, Tailwind CSS)

## Phase 2: Foundational Tasks

- [x] T004 Locate and examine root layout file at `app/layout.tsx`
- [x] T005 Locate and examine dashboard page file at `app/dashboard/page.tsx`
- [x] T006 Locate and examine home page file at `app/page.tsx`
- [x] T007 Locate and examine header component file at `app/components/Header.tsx` or similar
- [x] T008 Locate and examine footer component file at `app/components/Footer.tsx` or similar

## Phase 3: [US1] Complete App Layout After Login

Goal: Ensure users see the complete application layout (Header, Dashboard page, and Footer) after successful login.

Independent Test: Logging in and accessing the dashboard page shows Header, Dashboard content (form, tags, filters), and Footer all visible simultaneously.

### Implementation Tasks

- [x] T009 [P] [US1] Fix root layout in `app/layout.tsx` to ensure proper <html> and <body> tags exist
- [x] T010 [P] [US1] Fix root layout in `app/layout.tsx` to ensure {children} is rendered once and not conditional
- [x] T011 [US1] Fix root layout in `app/layout.tsx` to ensure Header is rendered above {children}
- [x] T012 [US1] Fix root layout in `app/layout.tsx` to ensure Footer is rendered below {children}
- [x] T013 [US1] Remove any auth-based conditions around layout in `app/layout.tsx` (if (user), if (!user))
- [x] T014 [US1] Verify Header component renders on ALL pages and is not conditionally hidden
- [x] T015 [US1] Verify Footer component renders on ALL pages and has no auth conditions
- [x] T016 [US1] Fix auth UI conditions in components to ensure login success does NOT hide UI
- [x] T017 [US1] Ensure dashboard page returns JSX (not null) and has no early return blocking render
- [x] T018 [US1] Ensure dashboard page contains Todo form UI, Tags section, and Filter UI components

## Phase 4: [US2] Home Page Content Visibility

Goal: Ensure the home page displays Hero section, Todo preview, and Features cards when visited.

Independent Test: Visiting the home page shows the Hero section with heading, text, and button, as well as Todo preview and Features cards.

### Implementation Tasks

- [x] T019 [US2] Examine home page content in `app/page.tsx` to ensure Hero section renders
- [x] T020 [US2] Examine home page content in `app/page.tsx` to ensure Todo preview section renders
- [x] T021 [P] [US2] Examine home page content in `app/page.tsx` to ensure Features cards render
- [x] T022 [P] [US2] Check CSS in home page to ensure no `hidden`, `h-0`, or `overflow-hidden` classes blocking visibility
- [x] T023 [US2] Ensure home page does not have auth-based conditions that hide content

## Phase 5: [US3] Navigation Stability

Goal: Ensure Header and Footer remain visible on all pages during navigation without disappearing.

Independent Test: Navigating between home, dashboard, and other pages maintains consistent visibility of Header and Footer.

### Implementation Tasks

- [x] T024 [US3] Verify Header component stays visible after navigation between pages
- [x] T025 [P] [US3] Ensure Header shows Home, Dashboard (after login), and Logout navigation links
- [x] T026 [P] [US3] Ensure Header shows Dashboard link when logged in
- [x] T027 [US3] Verify navigation does not cause Header/Footer to unmount during route changes

## Phase 6: [US4] App Crash Prevention

Goal: Fix issues causing app to load then close, infinite navigation, or failed fetch breaking UI.

Independent Test: App loads and stays mounted, with no infinite loading or console errors related to rendering.

### Implementation Tasks

- [x] T028 [US4] Remove invalid redirects on mount in all layout and page components
- [x] T029 [US4] Remove infinite router.push loops in all components
- [x] T030 [US4] Verify correct "use client" usage in components that require hooks
- [x] T031 [US4] Ensure no nested layout breaks mount in the application
- [x] T032 [US4] Check for and fix any conditions like `if (!user) return null` that cause blank screens

## Phase 7: Polish & Cross-Cutting Concerns

- [x] T033 Verify dashboard page exists at `app/dashboard/page.tsx` and renders properly
- [x] T034 If hooks are used in dashboard page, ensure "use client" directive is added to `app/dashboard/page.tsx`
- [x] T035 Ensure dashboard page UI includes Todo form (UI only), Tags section, Filter UI as specified
- [x] T036 Test that after login → dashboard renders immediately without blank screen
- [x] T037 Final validation: App loads and stays open with no disappearing UI
- [x] T038 Final validation: Login works properly
- [x] T039 Final validation: After login → Dashboard visible with content
- [x] T040 Final validation: Header & Footer visible on all pages
- [x] T041 Final validation: Home page shows Hero + content correctly
- [x] T042 Final validation: No blank screens appear anywhere in the app
- [x] T043 Final validation: No frontend console errors related to rendering
- [x] T044 Clean up any temporary debugging code or comments added during development