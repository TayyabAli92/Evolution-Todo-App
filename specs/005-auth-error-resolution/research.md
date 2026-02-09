# Research for Authentication System Stabilization

## Decision: Current Auth Flow Mapping
**Rationale**: Understanding the exact sequence of auth calls is critical to fixing the root issues.
**Alternatives considered**: Manual tracing vs automated logging - chose manual tracing for precision.

### Current Auth Call Sequence

#### 1. App Load Sequence
- Browser loads root layout (app/layout.tsx)
- AuthContext initializes
- useEffect in AuthContext calls getCurrentUser()
- authUtils.getCurrentUser() checks for token
- If token exists, calls apiClient.getCurrentUser() -> /api/v1/auth/me
- If no token, sets user to null

#### 2. Signup Sequence
- User fills registration form
- AuthContext.register() called
- authUtils.register() calls apiClient.register() -> /api/v1/auth/register
- Backend creates user and returns tokens
- Tokens stored in localStorage
- User object set in AuthContext

#### 3. Login Sequence
- User fills login form
- AuthContext.login() called
- authUtils.login() calls apiClient.login() -> /api/v1/auth/login
- Backend validates credentials and returns tokens
- Tokens stored in localStorage
- User object set in AuthContext

#### 4. Page Refresh Sequence
- Browser reloads page
- AuthContext initializes again
- useEffect calls getCurrentUser() regardless of previous state
- This triggers /api/v1/auth/me call if token exists
- If token is expired/invalid, causes 401 error

## Decision: Root Cause Identification
**Rationale**: Identifying where the flow breaks helps target fixes effectively.
**Alternatives considered**: Surface fixes vs root fixes - chose root fixes for permanence.

### Where Flow Breaks

#### 1. Incorrect Automatic Calls
- AuthContext automatically calls getCurrentUser() on mount
- No check if user is actually authenticated before calling /me endpoint
- This causes 401 errors when token is invalid/expired

#### 2. Missing/Invalid Token Issues
- Token expiration not properly handled before API calls
- No validation of token integrity before making requests
- Refresh token logic may fail silently

#### 3. Backend Validation Gaps
- Register endpoint returns inconsistent status codes (400 vs 500)
- No proper validation of both email AND username uniqueness before DB commit
- Error messages not standardized

#### 4. Database Constraint Mismatches
- Unique constraints on email/username not handled gracefully
- Raw SQL errors bubble up as 500 instead of proper client errors

## Decision: Technology Stack Understanding
**Rationale**: Understanding the stack helps ensure fixes align with existing architecture.
**Alternatives considered**: Different auth patterns - sticking with existing for consistency.

### Stack Components
- Frontend: Next.js 14+ with App Router
- Auth: Custom context with localStorage tokens
- Backend: FastAPI with JWT tokens
- DB: SQLModel with SQLite/PostgreSQL
- Auth Flow: Register → Login → Token Storage → API Requests