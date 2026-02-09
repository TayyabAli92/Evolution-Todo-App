# Feature Specification: Fix Frontend Layout and Routing Issues in Todo App

**Feature Branch**: `5-restore-todo-ui`
**Created**: 2026-01-22
**Status**: Draft
**Input**: User description: "Subject

You are working on an existing Next.js Todo App.

THIS IS A STRICT FRONTEND-ONLY TASK.
DO NOT touch backend, APIs, auth logic, database, or environment files.

CRITICAL PROBLEM (must be solved 100%):

User can LOGIN successfully

After login, ONLY a Logout button is visible

Dashboard page does NOT render

Header, Footer, Hero section are missing or not visible

App sometimes loads then disappears

ROOT CAUSE YOU MUST FIX:

Frontend routing, layout, conditional rendering, or layout mounting issues

This is NOT a backend or auth problem

GOAL:
After login, the user MUST see:

Header (always visible)

Dashboard page with form and sections

Footer (always visible)
Home page MUST show Hero + content correctly.

STRICT RULES (NON-NEGOTIABLE):

FRONTEND ONLY

DO NOT modify backend

DO NOT change auth logic

DO NOT remove existing pages

DO NOT use mock auth

DO NOT hide UI with conditions incorrectly

NO "assume backend is broken" excuses

WHAT TO DO (IN ORDER):

ROOT LAYOUT FIX

Check app/layout.tsx

Ensure <html>, <body>, and {children} are correct

Header + Footer MUST be rendered inside root layout

Ensure nothing conditionally hides {children}

HEADER & FOOTER

Header must render on ALL pages

Footer must render on ALL pages

Header must include:

Home

Dashboard (visible after login)

Logout

Header MUST NOT disappear after navigation

AUTH UI CONDITION FIX (VERY IMPORTANT)

Login works → auth state exists

Dashboard NOT showing = frontend condition bug

FIX:

Wrong if (!user) checks

Wrong redirect logic

Wrong client/server component usage

DO NOT change auth implementation, ONLY respect it correctly

DASHBOARD PAGE

Ensure /dashboard/page.tsx exists

Ensure it is a CLIENT component if using hooks

Dashboard MUST render after login

Dashboard MUST contain:

Todo form (UI only)

Tags section

Filter UI

NO blank screen allowed

HOME PAGE FIX

Home page MUST render:

Hero section (heading, text, button)

Todo preview section

Features cards

Ensure content is not hidden by layout or CSS

RENDERING"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - See Complete App Layout After Login (Priority: P1)

As a user who has successfully logged in, I want to see the complete application layout (Header, Dashboard page, and Footer) so that I can use the Todo app functionality.

**Why this priority**: This is the core user flow after login - if users only see a logout button without the dashboard, they cannot use the application's main features.

**Independent Test**: Can be fully tested by logging in and verifying that the header, dashboard content, and footer are all visible on the screen.

**Acceptance Scenarios**:

1. **Given** I am logged in to the Todo app, **When** I access the dashboard page, **Then** I see the Header, Dashboard content (form, tags, filters), and Footer all visible simultaneously
2. **Given** I am logged in to the Todo app, **When** I refresh the dashboard page, **Then** all UI elements remain visible and functional
3. **Given** I am logged in to the Todo app, **When** I navigate between pages, **Then** the Header and Footer remain visible consistently

---

### User Story 2 - Access Home Page with Complete Content (Priority: P2)

As a user visiting the home page, I want to see the complete content including Hero section, Todo preview, and Features cards so that I can understand the application's purpose and functionality.

**Why this priority**: The home page serves as the entry point and marketing page for the application, so all content must be visible to users.

**Independent Test**: Can be tested by visiting the home page and verifying that all content sections (Hero, Todo preview, Features) are visible.

**Acceptance Scenarios**:

1. **Given** I am on the home page, **When** I load the page, **Then** I see the Hero section with heading, text, and button
2. **Given** I am on the home page, **When** I scroll down, **Then** I see the Todo preview section and Features cards
3. **Given** I am on the home page, **When** I navigate from other pages, **Then** all content remains visible without disappearing

---

### User Story 3 - Navigate Between Pages Without UI Disappearing (Priority: P3)

As a user navigating the application, I want the Header and Footer to remain visible on all pages so that I can maintain consistent access to navigation.

**Why this priority**: Consistent navigation is crucial for user experience and prevents users from getting lost in the application.

**Independent Test**: Can be tested by navigating between home, dashboard, and other pages while verifying that Header and Footer remain consistently visible.

**Acceptance Scenarios**:

1. **Given** I am on any page in the app, **When** I navigate to another page, **Then** the Header and Footer remain visible without disappearing
2. **Given** I am on the dashboard page, **When** I click the Home link in the Header, **Then** I am taken to the home page with complete layout maintained
3. **Given** I am on the home page, **When** I click the Dashboard link in the Header, **Then** I am taken to the dashboard page with complete layout maintained

---

### Edge Cases

- What happens when the root layout conditionally hides children based on authentication state?
- How does the system handle client vs server component mismatches that cause UI disappearance?
- What occurs when authentication checks incorrectly hide content after successful login?
- How does the system behave when layout components unmount unexpectedly during navigation?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST render Header component on ALL pages including dashboard and home
- **FR-002**: System MUST render Footer component on ALL pages including dashboard and home
- **FR-003**: System MUST ensure root layout (app/layout.tsx) properly renders html, body, and children without conditional hiding
- **FR-004**: System MUST ensure Header contains Home, Dashboard (after login), and Logout navigation links
- **FR-005**: System MUST ensure Dashboard page renders completely after successful login (not just logout button)
- **FR-006**: System MUST ensure Home page displays Hero section, Todo preview, and Features cards
- **FR-007**: System MUST fix wrong conditional checks like if (!user) that incorrectly hide content after login
- **FR-008**: System MUST fix incorrect redirect logic that prevents proper page rendering
- **FR-009**: System MUST ensure proper client/server component usage with "use client" directives where needed
- **FR-010**: System MUST ensure /dashboard/page.tsx exists and is a CLIENT component if using hooks
- **FR-011**: System MUST ensure Dashboard page contains Todo form, Tags section, and Filter UI components
- **FR-012**: System MUST ensure Header does not disappear after navigation between pages
- **FR-013**: System MUST ensure no blank screens appear after successful login
- **FR-014**: System MUST ensure existing authentication implementation works without modification
- **FR-015**: System MUST ensure CSS and layout styling does not hide content incorrectly

### Key Entities

- **Root Layout Component**: Manages the main HTML structure and ensures children are properly rendered
- **Header Component**: Contains navigation links visible on all pages
- **Footer Component**: Contains footer content visible on all pages
- **Dashboard Page**: Main authenticated user interface with todo form, tags, and filters
- **Home Page**: Public landing page with Hero section, Todo preview, and Features cards
- **Authentication State**: Tracks user login status without affecting UI visibility incorrectly

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: After successful login, user sees Header, Dashboard content (form, tags, filters), and Footer simultaneously
- **SC-002**: Home page renders Hero section with heading, text, and button within 3 seconds of loading
- **SC-003**: Dashboard page renders completely with all required UI components within 3 seconds of login
- **SC-004**: Header and Footer remain visible on all pages during navigation without disappearing
- **SC-005**: No blank screens appear after successful login - only logout button issue is resolved
- **SC-006**: All navigation links in Header work correctly (Home, Dashboard, Logout)
- **SC-007**: Home page displays all content sections: Hero, Todo preview, and Features cards
- **SC-008**: Root layout (app/layout.tsx) properly renders html, body, and {children} without conditional hiding
- **SC-009**: Authentication state is respected correctly without incorrectly hiding UI components
- **SC-010**: Existing backend functionality remains unchanged and continues to work as expected