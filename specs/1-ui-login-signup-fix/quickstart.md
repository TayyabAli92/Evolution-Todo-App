# Quickstart Guide: UI Login/Signup Fix

**Feature**: UI Login/Signup Fix
**Version**: 1.0
**Date**: 2026-01-31

## Overview

This quickstart guide provides the essential information to implement the UI Login/Signup Fix feature, focusing on compact signup form, password visibility toggles, and header username display.

## Prerequisites

- Next.js 14+ with App Router
- React 18+
- TypeScript
- Tailwind CSS
- Existing auth context/state management system
- Heroicons or similar icon library

## Key Implementation Steps

### 1. Update Signup Form UI

#### File: `frontend/src/app/auth/register/page.tsx`

1. **Import necessary hooks and icons**:
```tsx
'use client';
import { useState } from 'react';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';
```

2. **Add password visibility state**:
```tsx
const [passwordVisible, setPasswordVisible] = useState(false);
const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
```

3. **Update form structure to be more compact**:
- Remove excessive padding/margin from container
- Keep only required fields: username, email, password, confirmPassword
- Add eye icons next to password fields

4. **Implement password toggle functionality**:
```tsx
<input
  type={passwordVisible ? 'text' : 'password'}
  // ... other props
/>
<button
  type="button"
  onClick={() => setPasswordVisible(!passwordVisible)}
>
  {passwordVisible ? <EyeSlashIcon /> : <EyeIcon />}
</button>
```

### 2. Update Auth Context

#### File: `frontend/src/context/AuthContext.tsx`

1. **Extend auth state to include username**:
```tsx
interface AuthState {
  user: User | null;
  username: string | null;  // NEW FIELD
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
}
```

2. **Update login/signup handlers to store username**:
```tsx
const login = async (credentials: UserLogin) => {
  const response = await apiClient.login(credentials);
  // Store username from response
  setUsername(response.username || response.user?.username);
  // ... other logic
};

const register = async (userData: UserRegistration) => {
  const response = await apiClient.register(userData);
  // Store username from response
  setUsername(response.username || response.user?.username);
  // ... other logic
};
```

3. **Update logout handler to clear username**:
```tsx
const logout = async () => {
  // ... existing logout logic
  setUsername(null);
};
```

### 3. Update Header Component

#### File: `frontend/src/components/Header.tsx`

1. **Import auth context**:
```tsx
import { useAuth } from '../context/AuthContext';
```

2. **Access auth state**:
```tsx
const { user, username, isAuthenticated, logout } = useAuth();
```

3. **Conditionally render header content**:
```tsx
{isAuthenticated && username ? (
  <div className="flex items-center space-x-4">
    <span>Welcome, {username}</span>
    <button onClick={logout}>Logout</button>
  </div>
) : (
  <div className="flex items-center space-x-4">
    <Link href="/auth/login">Login</Link>
    <Link href="/auth/register">Sign Up</Link>
  </div>
)}
```

## Testing Checklist

### Signup Form
- [ ] Form appears compact and centered
- [ ] Only required fields (username, email, password, confirmPassword) are present
- [ ] Password visibility toggle works for both fields
- [ ] Eye icons change state appropriately
- [ ] Form is responsive on mobile devices

### Auth State
- [ ] Username is stored in auth state after successful signup
- [ ] Username is stored in auth state after successful login
- [ ] Username is cleared from auth state on logout
- [ ] Existing auth functionality is preserved

### Header Display
- [ ] Username appears in header after successful login/signup
- [ ] Login/Signup buttons disappear when logged in
- [ ] Username disappears and buttons reappear on logout
- [ ] Header remains responsive across devices

## Common Issues & Solutions

### Issue: Password visibility not working
**Solution**: Ensure the input type changes between 'password' and 'text' based on visibility state

### Issue: Username not appearing in header
**Solution**: Verify that the auth context is properly updated with username after login/signup

### Issue: Header not updating after logout
**Solution**: Check that the logout function properly clears the username from auth state

## Environment Setup

1. Ensure backend is running on `http://localhost:8000`
2. Ensure frontend is running on `http://localhost:3000`
3. Verify API endpoints are accessible from frontend

## Integration Points

- **Auth API**: `/api/v1/auth/register`, `/api/v1/auth/login`, `/api/v1/auth/me`
- **Auth Context**: `frontend/src/context/AuthContext.tsx`
- **Header Component**: `frontend/src/components/Header.tsx`
- **Signup Page**: `frontend/src/app/auth/register/page.tsx`
- **Login Page**: `frontend/src/app/auth/login/page.tsx`

## Success Metrics

- Users can successfully sign up with the compact form
- Password visibility toggles work as expected
- Username appears in header after login/signup
- Header buttons show/hide appropriately based on auth status
- All functionality works without backend changes