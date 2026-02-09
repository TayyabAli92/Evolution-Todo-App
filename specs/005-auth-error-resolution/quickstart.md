# Quickstart Guide for Authentication System

## Overview
This guide explains how to set up and use the stabilized authentication system for the Todo App.

## Prerequisites
- Node.js 18+ for frontend
- Python 3.9+ for backend
- SQLite (or PostgreSQL for production)

## Setup

### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python start_server.py
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## Auth Flow

### 1. User Registration
```javascript
// Register a new user
const response = await apiClient.register({
  username: 'john_doe',
  email: 'john@example.com',
  password: 'securePassword123',
  first_name: 'John',
  last_name: 'Doe'
});
```

**Expected Response**: 200 OK with tokens and user data
**Error Responses**:
- 409 Conflict if email or username exists
- 422 Validation error for invalid input
- 500 Internal server error for unexpected issues

### 2. User Login
```javascript
// Login with credentials
const response = await apiClient.login({
  email: 'john@example.com',
  password: 'securePassword123'
});
```

**Expected Response**: 200 OK with tokens and user data
**Error Responses**: 401 Unauthorized for invalid credentials

### 3. Token Refresh
```javascript
// Refresh access token using refresh token
const response = await authUtils.refreshToken();
```

**Expected Response**: New access token
**Error Responses**: 401 Unauthorized if refresh token is invalid

### 4. Get Current User
```javascript
// Get current authenticated user
const user = await apiClient.getCurrentUser();
```

**Expected Response**: 200 OK with user data
**Error Responses**: 401 Unauthorized if token is invalid/expired

## Error Handling

### Standard Error Format
```json
{
  "success": false,
  "error": "Descriptive error message",
  "details": {
    "timestamp": "2026-01-29T10:00:00Z",
    "endpoint": "/api/auth/endpoint"
  }
}
```

### Common Error Codes
- **401 Unauthorized**: Invalid or expired token
- **409 Conflict**: Duplicate email or username during registration
- **422 Unprocessable Entity**: Validation errors
- **500 Internal Server Error**: Unexpected server errors

## Security Best Practices
- Store tokens securely in localStorage (frontend) or httpOnly cookies
- Implement proper token expiration handling
- Use HTTPS in production
- Validate all user inputs
- Sanitize all data before database operations