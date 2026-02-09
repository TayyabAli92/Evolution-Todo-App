# Implementation Plan: Authentication System Stabilization

## Technical Context

This plan addresses critical authentication errors (400, 401, 500) in the Todo App's authentication system. The system consists of a Next.js frontend with App Router, FastAPI backend, and SQLite database using SQLAlchemy ORM. The auth flow includes Register → Login → Refresh → /me endpoints.

The main issues include:
- Refresh endpoint called when user is not authenticated
- /me endpoint called without valid access token
- Login returning 401 after signup
- Register returning inconsistent error codes (400 and 500)
- Database constraint violations causing 500 errors

## Constitution Check

All planned changes comply with the Hackathon Todo Constitution:
- Maintains SDD approach (following spec → plan → tasks sequence)
- Preserves authentication requirement (JWT-based via Better Auth)
- Ensures data isolation (user ownership verification maintained)
- Keeps monorepo structure intact (separate frontend/backend)
- Maintains persistent database operations

## Gates

- [x] Technical Context complete
- [x] Constitution compliance verified
- [x] All requirements traceable to spec
- [x] Minimal change approach confirmed
- [x] Rollback strategy documented
- [x] No breaking changes to core functionality

## Phase 0: Research

Completed in research.md - mapped current auth flow, identified root causes, and understood technology stack.

## Phase 1: Design & Contracts

Completed in data-model.md and contracts/auth-openapi.yaml - defined data models, validation rules, and API contracts with proper error handling.

## Phase 2: Implementation Plan

### 2.1 Current Flow Diagnosis

#### App Load Sequence:
1. Root layout loads
2. AuthContext initializes
3. useEffect calls getCurrentUser() if token exists
4. apiClient.getCurrentUser() calls /api/v1/auth/me
5. Backend verifies token and returns user data

#### Signup Sequence:
1. User fills registration form
2. AuthContext.register() called
3. apiClient.register() calls /api/v1/auth/register
4. Backend validates data and creates user
5. Tokens returned and stored in localStorage

#### Login Sequence:
1. User fills login form
2. AuthContext.login() called
3. apiClient.login() calls /api/v1/auth/login
4. Backend validates credentials and returns tokens
5. Tokens stored and user state updated

#### Page Refresh Sequence:
1. Page reloads
2. AuthContext initializes
3. Checks for token validity
4. Makes API call to verify authentication

### 2.2 Root Cause Map

#### Layer 1: Frontend Auth Lifecycle Logic
- **Issue**: AuthContext automatically calls getCurrentUser() on mount without checking if user is authenticated
- **Impact**: Triggers /me API call without valid token, causing 401 errors
- **Location**: frontend/src/context/AuthContext.tsx

#### Layer 2: Token Storage & Usage
- **Issue**: Token refresh logic fails silently, leading to expired tokens
- **Impact**: API calls fail with 401 after tokens expire
- **Location**: frontend/src/lib/auth.ts and frontend/src/lib/api.ts

#### Layer 3: Backend Validation & Responses
- **Issue**: Register endpoint returns inconsistent status codes (400 vs 500) for duplicate users
- **Impact**: Frontend can't properly handle registration errors
- **Location**: backend/src/services/auth_service.py

#### Layer 4: Database Constraints & Safety
- **Issue**: Unique constraints not handled gracefully, causing 500 errors
- **Impact**: Raw SQL errors bubble up to API layer
- **Location**: backend/src/services/auth_service.py

### 2.3 Correct Target Auth Flow

#### What is allowed BEFORE login:
- Access to public pages (home, about, login, register)
- Token refresh when refresh token exists
- API calls without authentication headers

#### What must happen ONLY AFTER login:
- Access to protected endpoints (/dashboard, /api/v1/auth/me)
- Calling getCurrentUser() to verify session
- Using access tokens in API requests

#### What must NEVER run for unauthenticated users:
- Automatic calls to /api/v1/auth/me
- Protected resource access without valid tokens
- Token refresh without valid refresh token

### 2.4 Step-by-Step Fix Plan

#### Step 1: Frontend Auth Lifecycle Fix
**Objective**: Prevent automatic calls to protected endpoints before authentication

**Files to modify**:
- frontend/src/context/AuthContext.tsx

**Changes**:
1. Add authentication check before calling getCurrentUser() in useEffect
2. Only make /me API call if valid token exists
3. Handle token validation before API requests

#### Step 2: Token Management Enhancement
**Objective**: Improve token storage, validation, and refresh logic

**Files to modify**:
- frontend/src/lib/auth.ts
- frontend/src/lib/api.ts

**Changes**:
1. Enhance refreshToken() with proper error handling
2. Add token validation before making API calls
3. Implement smart token refresh logic

#### Step 3: Backend Validation Improvement
**Objective**: Standardize error responses and improve validation

**Files to modify**:
- backend/src/services/auth_service.py

**Changes**:
1. Add separate checks for email and username uniqueness
2. Return consistent 409 Conflict for duplicate users
3. Handle database constraints gracefully

#### Step 4: Database Constraint Safety
**Objective**: Prevent 500 errors from constraint violations

**Files to modify**:
- backend/src/services/auth_service.py

**Changes**:
1. Add try-catch around database commit
2. Convert constraint violations to proper HTTP responses
3. Provide specific error messages for different constraint types

### 2.5 Implementation Sequence

#### Phase 1: Prepare Environment
1. Backup current auth-related files
2. Test current functionality to establish baseline
3. Document current error responses

#### Phase 2: Backend Fixes
1. Update auth_service.py to handle duplicates properly
2. Test backend endpoints individually
3. Verify error responses are consistent

#### Phase 3: Frontend Fixes
1. Update AuthContext.tsx to prevent auto-calls
2. Enhance token management in auth.ts and api.ts
3. Test frontend authentication flow

#### Phase 4: Integration Testing
1. Complete auth flow testing (register → login → refresh → me)
2. Verify error handling works correctly
3. Confirm no breaking changes to existing functionality

### 2.6 Verification Checklist

#### After Backend Fix:
- [ ] Register returns 409 Conflict for duplicate emails
- [ ] Register returns 409 Conflict for duplicate usernames
- [ ] Register returns 422 for validation errors
- [ ] No 500 errors for constraint violations
- [ ] Proper error messages for different failure types

#### After Frontend Fix:
- [ ] AuthContext doesn't call getCurrentUser() without valid token
- [ ] /me endpoint only called when access token exists
- [ ] Token refresh works properly
- [ ] Protected routes handled correctly

#### After Integration:
- [ ] Registration flow works without errors
- [ ] Login flow works correctly
- [ ] Token refresh functions properly
- [ ] /me endpoint accessible after login
- [ ] All existing functionality preserved

### 2.7 Rollback Plan

#### Before Changes:
1. Create backup of auth-related files:
   - backend/src/services/auth_service.py
   - frontend/src/context/AuthContext.tsx
   - frontend/src/lib/auth.ts
   - frontend/src/lib/api.ts

#### If Issues Occur:
1. Restore original files from backup
2. Restart backend and frontend applications
3. Test that original functionality is restored

#### Rollback Commands:
```bash
# Restore backend
cp backend/src/services/auth_service.py.bak backend/src/services/auth_service.py

# Restore frontend files
cp frontend/src/context/AuthContext.tsx.bak frontend/src/context/AuthContext.tsx
cp frontend/src/lib/auth.ts.bak frontend/src/lib/auth.ts
cp frontend/src/lib/api.ts.bak frontend/src/lib/api.ts
```

## Success Criteria

- Zero 500 errors during authentication operations
- Consistent 409 responses for duplicate registrations
- No automatic calls to protected endpoints before authentication
- Proper token refresh handling
- All existing functionality preserved