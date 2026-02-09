# Research: UI Login/Signup Fix

**Feature**: UI Login/Signup Fix
**Date**: 2026-01-31
**Researcher**: Senior Engineer

## Executive Summary

This research addresses the implementation of a compact signup form with password visibility toggles and header username display functionality. The research covers Next.js App Router patterns, password visibility implementations, and header component integration with auth state.

## Decision 1: Password Visibility Toggle Implementation

**Decision**: Implement password visibility toggle using state management and eye icon components

**Rationale**:
- Need to allow users to toggle password visibility for both password and confirm password fields
- Must integrate seamlessly with existing form validation
- Should follow accessibility best practices
- Should use existing icon library (Heroicons) if available

**Alternatives considered**:
- Using native browser password reveal: Not customizable enough for design requirements
- Third-party password components: Overkill for simple visibility toggle
- Custom SVG icons: May not match existing design system

**Implementation approach**:
- Use React state to track visibility state for each password field
- Use eye/eye-slash icons from Heroicons library
- Toggle input type between "password" and "text" based on state

## Decision 2: Compact Signup Form Layout

**Decision**: Implement a compact, centered form using Tailwind CSS with reduced vertical spacing

**Rationale**:
- Current form is too tall/fullscreen, making it difficult to use
- Need to maintain responsive design across devices
- Should follow existing design patterns in the application
- Must not disrupt existing form functionality

**Alternatives considered**:
- Modal dialog approach: May complicate navigation flow
- Multi-step form: Unnecessary complexity for simple signup
- Card-based layout: Could work but needs careful sizing

**Implementation approach**:
- Reduce vertical padding/margin in form container
- Use a max-width constraint to prevent overly wide forms on large screens
- Maintain proper spacing between form elements
- Ensure mobile responsiveness is preserved

## Decision 3: Auth State Integration for Username

**Decision**: Store username in existing auth context alongside token information

**Rationale**:
- Need to persist username after login/signup for header display
- Must integrate with existing authentication system
- Should be cleared appropriately on logout
- Should not interfere with existing auth functionality

**Alternatives considered**:
- Storing in localStorage separately: Creates multiple sources of truth
- Fetching username on each page load: Inefficient and may cause flickering
- Passing as props: Doesn't persist across navigation

**Implementation approach**:
- Update existing auth context provider to include username field
- Set username upon successful login/signup using existing API response
- Clear username on logout along with other auth state

## Decision 4: Header Component Updates

**Decision**: Conditionally render header content based on auth state

**Rationale**:
- Need to show username when user is logged in
- Need to hide login/signup buttons when logged in
- Need to revert to original state when logged out
- Should be smooth and instantaneous

**Alternatives considered**:
- Separate header components: Would duplicate code
- CSS-based hiding: Less semantic and harder to manage
- URL-based state: Doesn't reflect actual auth state

**Implementation approach**:
- Use auth context to access username and login state
- Conditionally render username element when logged in
- Conditionally render login/signup buttons when not logged in
- Update on logout to remove username and show buttons again

## Best Practices for Next.js App Router

**Pattern**: Client components with proper "use client" directives
- Pages that use hooks (useState, useEffect, etc.) must include "use client" at the top
- Components interacting with browser APIs need client directives
- Server components should be used when possible for performance

**Pattern**: Form handling with React Hook Form or controlled components
- Controlled components work well for simple forms like login/signup
- Can easily integrate with password visibility toggle
- Maintain proper validation flow

**Pattern**: Context API for global state management
- Auth context is already established in the application
- Follow existing patterns for consistency
- Ensure proper provider wrapping in layout

## Security Considerations

**Password visibility**: Showing passwords is acceptable when user explicitly requests it
- Should only be visible while the eye icon is clicked
- Should not be persisted or logged anywhere
- Follows standard web application patterns

**Username storage**: Storing username in client state is acceptable
- Username is not sensitive information like password or token
- Same security considerations as existing token storage
- Part of user profile information already accessible

## Accessibility Requirements

**Password toggle**: Must be accessible to screen readers and keyboard users
- Proper aria-labels for toggle buttons
- Keyboard navigable
- Visual indicators for current state

**Form layout**: Maintain proper labeling and focus management
- Associate labels with inputs
- Preserve tab order
- Provide proper error messaging

## Technical Unknowns Resolved

**Auth context structure**: The existing auth context handles user state and tokens
- Need to extend to include username field
- Follow existing patterns for state management
- Update login/signup handlers to set username

**API response format**: Login/signup APIs should return user information
- Verify current API response includes username
- If not available, may need to make additional call to fetch user profile
- Preferably include in existing response to minimize requests

**Header component integration**: Existing header should be adaptable
- Check current auth state integration patterns
- Verify ability to conditionally render content
- Ensure responsive behavior is maintained