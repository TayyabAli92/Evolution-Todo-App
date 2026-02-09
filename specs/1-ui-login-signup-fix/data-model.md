# Data Model: UI Login/Signup Fix

**Feature**: UI Login/Signup Fix
**Version**: 1.0
**Date**: 2026-01-31

## Overview

This data model defines the state structures and entity relationships for the UI Login/Signup Fix feature. The changes are primarily focused on frontend state management without modifying backend data structures.

## Auth State Extensions

### AuthState Interface
The existing authentication state needs to be extended to include username information.

**Fields**:
- `user`: `User | null` (existing field)
- `username`: `string | null` (NEW - stores the logged-in user's username)
- `token`: `string | null` (existing field)
- `isAuthenticated`: `boolean` (existing field)
- `loading`: `boolean` (existing field)

**Validation**:
- `username` must be a string when authenticated
- `username` must be null when not authenticated
- `username` should match the format of usernames in the system

**State Transitions**:
- `anonymous` → `authenticated`: username is set from login/signup response
- `authenticated` → `anonymous`: username is cleared on logout

## Password Visibility State

### PasswordVisibility Interface
State management for password field visibility toggles.

**Fields**:
- `passwordVisible`: `boolean` (controls main password field visibility)
- `confirmPasswordVisible`: `boolean` (controls confirm password field visibility)

**Default Values**:
- `passwordVisible`: `false`
- `confirmPasswordVisible`: `false`

**State Transitions**:
- `hidden` ↔ `visible`: Toggled by clicking eye icons on respective fields

## User Entity (Existing)

### User Interface
The existing user entity that includes username information.

**Fields**:
- `id`: `string` (user identifier)
- `username`: `string` (unique username)
- `email`: `string` (user email)
- `first_name`: `string | null` (optional)
- `last_name`: `string | null` (optional)

**Constraints**:
- `username` must be unique
- `email` must be valid email format
- `username` should not be empty

## Form Data Structures

### SignupFormData Interface
Structure for the signup form data with only required fields.

**Fields**:
- `username`: `string` (required)
- `email`: `string` (required)
- `password`: `string` (required)
- `confirmPassword`: `string` (required)

**Validation Rules**:
- `username`: Required, minimum length 3, alphanumeric with underscores/hyphens
- `email`: Required, valid email format
- `password`: Required, minimum length 8, with complexity requirements
- `confirmPassword`: Required, must match password field

## Header Display State

### HeaderDisplay Interface
State structure for determining header content based on auth status.

**Fields**:
- `isLoggedIn`: `boolean` (derived from auth state)
- `username`: `string | null` (display username when logged in)
- `showAuthButtons`: `boolean` (show login/signup when not logged in)

**State Relationships**:
- When `isLoggedIn` is true, show username and hide auth buttons
- When `isLoggedIn` is false, hide username and show auth buttons

## API Response Extensions

### LoginResponse (Extended)
The existing login response may need to include username for immediate display.

**Fields**:
- `access_token`: `string` (existing)
- `token_type`: `string` (existing)
- `username`: `string` (NEW - for immediate username display)
- `user`: `User` (existing)

### SignupResponse (Extended)
The existing signup response may need to include username for immediate display.

**Fields**:
- `message`: `string` (existing)
- `user_id`: `string` (existing)
- `username`: `string` (NEW - for immediate username display)
- `token`: `string` (existing)

## Relationships

### AuthState ↔ User
- One-to-zero-or-one relationship
- AuthState may have a User when authenticated
- When authenticated, AuthState.username should match User.username

### AuthState ↔ HeaderDisplay
- One-to-one relationship
- HeaderDisplay is derived from AuthState
- HeaderDisplay reflects the isLoggedIn and username from AuthState

### PasswordVisibility ↔ SignupForm
- One-to-one relationship
- PasswordVisibility controls the display attributes of password fields in SignupForm
- Changes in PasswordVisibility directly affect form field properties

## Constraints & Validation

### Cross-field Validation
- `password` and `confirmPassword` must match
- `username` uniqueness should be validated against existing users

### State Consistency
- AuthState.username should always match the username in the User object (when available)
- PasswordVisibility state should be reset when navigating away from forms
- Header display should update immediately when auth state changes

## Lifecycle Events

### Login/Signup Success
1. Set `authState.username` from response
2. Update `headerDisplay` to show username
3. Hide login/signup buttons in header

### Logout
1. Clear `authState.username`
2. Update `headerDisplay` to hide username
3. Show login/signup buttons in header

### Password Toggle
1. Update `passwordVisibility` state
2. Toggle input type between "password" and "text"
3. Update eye icon to reflect current state