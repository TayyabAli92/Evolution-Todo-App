# API Contracts for Frontend UI Fixes

## Overview
This document outlines the API contracts used by the frontend UI components. Since this is a frontend UI-only fix, we're documenting the existing API contracts that the UI components interact with.

## Base URL
- **Development**: `http://localhost:8000`
- **Production**: Configured via environment variables

## Authentication Endpoints

### POST /api/v1/auth/login
Authenticate user and return session token.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "secure_password"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "string",
      "email": "user@example.com",
      "first_name": "John",
      "last_name": "Doe"
    },
    "token": "jwt_token"
  },
  "message": "Login successful"
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Invalid credentials"
}
```

### POST /api/v1/auth/register
Register a new user account.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "secure_password",
  "first_name": "John",
  "last_name": "Doe"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "string",
      "email": "user@example.com",
      "first_name": "John",
      "last_name": "Doe"
    }
  },
  "message": "Registration successful"
}
```

## Task Management Endpoints

### GET /api/v1/todos
Retrieve user's todo items with optional pagination and filtering.

**Query Parameters:**
- `offset`: number (default: 0)
- `limit`: number (default: 10)
- `status`: "all"|"completed"|"pending" (default: "all")
- `priority`: "all"|"low"|"medium"|"high" (default: "all")

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "title": "Task title",
      "description": "Task description",
      "priority": "high",
      "is_completed": false,
      "due_date": "2023-12-31T23:59:59.000Z",
      "category_id": "string",
      "created_at": "2023-01-01T00:00:00.000Z",
      "updated_at": "2023-01-01T00:00:00.000Z"
    }
  ],
  "pagination": {
    "total": 100,
    "offset": 0,
    "limit": 10
  }
}
```

### POST /api/v1/todos
Create a new todo item.

**Request:**
```json
{
  "title": "New task",
  "description": "Task description",
  "priority": "medium",
  "due_date": "2023-12-31T23:59:59.000Z",
  "category_id": "category_id"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "title": "New task",
    "description": "Task description",
    "priority": "medium",
    "is_completed": false,
    "due_date": "2023-12-31T23:59:59.000Z",
    "category_id": "category_id",
    "created_at": "2023-01-01T00:00:00.000Z",
    "updated_at": "2023-01-01T00:00:00.000Z"
  },
  "message": "Task created successfully"
}
```

### PUT /api/v1/todos/{id}
Update an existing todo item.

**Request:**
```json
{
  "title": "Updated task",
  "description": "Updated description",
  "priority": "high",
  "due_date": "2023-12-31T23:59:59.000Z",
  "category_id": "category_id"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "title": "Updated task",
    "description": "Updated description",
    "priority": "high",
    "is_completed": false,
    "due_date": "2023-12-31T23:59:59.000Z",
    "category_id": "category_id",
    "created_at": "2023-01-01T00:00:00.000Z",
    "updated_at": "2023-01-02T00:00:00.000Z"
  },
  "message": "Task updated successfully"
}
```

### PATCH /api/v1/todos/{id}/complete
Toggle the completion status of a todo item.

**Request:**
```json
{
  "is_completed": true
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "title": "Task title",
    "description": "Task description",
    "priority": "medium",
    "is_completed": true,
    "due_date": "2023-12-31T23:59:59.000Z",
    "category_id": "string",
    "created_at": "2023-01-01T00:00:00.000Z",
    "updated_at": "2023-01-02T00:00:00.000Z"
  },
  "message": "Task completion status updated"
}
```

### DELETE /api/v1/todos/{id}
Delete a todo item.

**Response:**
```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

## Category Management Endpoints

### GET /api/v1/categories
Retrieve user's categories.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "name": "Work",
      "color": "#FF5733",
      "created_at": "2023-01-01T00:00:00.000Z",
      "updated_at": "2023-01-01T00:00:00.000Z"
    }
  ]
}
```

### POST /api/v1/categories
Create a new category.

**Request:**
```json
{
  "name": "Personal",
  "color": "#33FF57"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "name": "Personal",
    "color": "#33FF57",
    "created_at": "2023-01-01T00:00:00.000Z",
    "updated_at": "2023-01-01T00:00:00.000Z"
  },
  "message": "Category created successfully"
}
```

## User Profile Endpoints

### GET /api/v1/auth/me
Get current user's profile information.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "email": "user@example.com",
    "first_name": "John",
    "last_name": "Doe",
    "created_at": "2023-01-01T00:00:00.000Z",
    "updated_at": "2023-01-01T00:00:00.000Z"
  }
}
```

## Error Responses

All endpoints may return standardized error responses:

```json
{
  "success": false,
  "error": "Error message",
  "statusCode": 400
}
```

## Request Headers

All authenticated requests must include:
- `Authorization: Bearer {token}`
- `Content-Type: application/json`

## Response Headers

All responses include:
- `Content-Type: application/json`
- `X-Request-ID: {unique-request-id}` (for debugging)