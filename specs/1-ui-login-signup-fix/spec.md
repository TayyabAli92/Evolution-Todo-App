# Specification: UI Login/Signup Fix

**Feature**: UI Login/Signup Fix
**Version**: 1.0
**Author**: Senior Engineer
**Date**: 2026-01-31
**Branch**: `1-ui-login-signup-fix`
**Status**: Proposed

## Overview

Fix the login/signup UI to improve user experience by reducing form size, adding password visibility toggles, and updating header to display logged-in user's username. This is a frontend-only change that will not affect backend auth logic, database, APIs, middleware, routing, or token generation.

## Business Context

Users have reported that the current signup form is too tall/fullscreen, making it difficult to use. Additionally, users want to see their username displayed in the header after logging in, and they need password visibility toggles for better usability.

## Success Criteria

- Users can see a compact, user-friendly signup form that fits well on screen
- Users can toggle password visibility on both password and confirm password fields
- After successful login/signup, the header displays the logged-in user's username
- When logged in, login/signup buttons are hidden from header
- On logout, username is removed from header and login/signup buttons reappear
- All changes are frontend-only with no backend modifications

## User Scenarios & Testing

**Scenario 1: New user signup**
- A new user visits the signup page
- Sees a compact, well-formatted form with username, email, password, and confirm password fields
- Can toggle visibility of both password fields using eye icons
- After successful signup, sees their username in the header

**Scenario 2: Existing user login**
- An existing user visits the login page
- After successful login, sees their username in the header
- Login/signup buttons are no longer visible in the header

**Scenario 3: User logout**
- A logged-in user clicks logout
- Their username disappears from the header
- Login/signup buttons reappear in the header

## Functional Requirements

**FR-1: Signup Form UI**
- The signup form must be compact and not take up the full screen height
- The form must contain only four fields: Username, Email, Password, Confirm Password
- The layout must be clean, centered, and responsive
- No additional validation changes are required

**FR-2: Password Visibility Toggle**
- Both password fields (Password and Confirm Password) must have eye icon toggles
- Clicking the eye icon must show/hide the password
- The eye icon must visually indicate the current state (showing/hiding)

**FR-3: Login State Management**
- After successful login, the user's username must be stored in the existing auth state
- The implementation must use existing token/session/localStorage mechanisms
- Login API response format must not be changed

**FR-4: Header Updates**
- After login/signup success, the header must display the logged-in user's username
- When user is logged in, login/signup buttons must be hidden from header
- On logout, the username must be removed from header
- On logout, login/signup buttons must reappear in header

**FR-5: Frontend-Only Changes**
- No changes to backend auth logic
- No changes to database operations
- No changes to API endpoints
- No changes to middleware or routing
- No changes to token generation mechanisms

## Non-Functional Requirements

**NFR-1: Compatibility**
- The UI changes must work across all supported browsers
- The header updates must be responsive across device sizes

**NFR-2: Performance**
- Header updates must be instantaneous after login/logout
- Password visibility toggles must respond immediately to user interaction

## Constraints

- Backend auth logic, database, APIs, middleware, routing, and token generation must remain unchanged
- Only frontend UI and state management can be modified
- Existing authentication flow must continue to work as before
- All existing functionality must be preserved

## Assumptions

- The existing auth state management system (tokens, session, or localStorage) is sufficient for storing username
- The header component is already integrated with the auth context/state
- The login and signup APIs return user information that includes username
- The existing password validation and security measures are adequate

## Dependencies

- Existing authentication API endpoints
- Existing auth state/context system
- Existing header component structure

## Risks

**Risk 1**: Storing username in auth state may expose user information
- *Mitigation*: Use same security measures as existing token storage

**Risk 2**: Header component may not be properly integrated with auth state
- *Mitigation*: Verify existing integration patterns before implementation

## Out of Scope

- Changing backend authentication logic
- Modifying database schemas
- Updating API endpoints
- Changing routing behavior
- Modifying token generation algorithms
- Adding new validation rules
- Changing form field validation