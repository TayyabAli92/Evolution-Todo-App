# API Contracts: Todo App

## Authentication Endpoints

### POST /api/v1/auth/register
- **Purpose**: Register a new user
- **Request Body**:
  ```json
  {
    "username": "string (required)",
    "email": "string (required)",
    "password": "string (required, min 8 chars)"
  }
  ```
- **Response**:
  ```json
  {
    "user": {
      "id": "integer",
      "username": "string",
      "email": "string",
      "created_at": "datetime"
    },
    "access_token": "string",
    "refresh_token": "string",
    "token_type": "string"
  }
  ```
- **Status Codes**: 200 (success), 400 (validation error), 409 (duplicate user)

### POST /api/v1/auth/login
- **Purpose**: Authenticate user and return tokens
- **Request Body**:
  ```json
  {
    "email": "string (required)",
    "password": "string (required)"
  }
  ```
- **Response**:
  ```json
  {
    "user": {
      "id": "integer",
      "username": "string",
      "email": "string",
      "created_at": "datetime"
    },
    "access_token": "string",
    "refresh_token": "string",
    "token_type": "string"
  }
  ```
- **Status Codes**: 200 (success), 401 (invalid credentials)

### POST /api/v1/auth/logout
- **Purpose**: Invalidate user session
- **Response**:
  ```json
  {
    "message": "Successfully logged out"
  }
  ```
- **Status Codes**: 200 (success)

### GET /api/v1/auth/me
- **Purpose**: Get current authenticated user
- **Headers**: Authorization: Bearer {token}
- **Response**:
  ```json
  {
    "id": "integer",
    "username": "string",
    "email": "string",
    "created_at": "datetime"
  }
  ```
- **Status Codes**: 200 (success), 401 (unauthorized)

## Task Endpoints

### GET /api/v1/tasks
- **Purpose**: Fetch all tasks for logged-in user
- **Headers**: Authorization: Bearer {token}
- **Query Parameters**:
  - priority: 'low' | 'medium' | 'high' (optional)
  - completed: boolean (optional)
  - limit: integer (optional, default 50)
  - offset: integer (optional, default 0)
- **Response**:
  ```json
  [
    {
      "id": "integer",
      "title": "string",
      "description": "string (optional)",
      "priority": "'low' | 'medium' | 'high'",
      "due_date": "datetime (optional)",
      "completed": "boolean",
      "owner_id": "integer",
      "created_at": "datetime",
      "updated_at": "datetime"
    }
  ]
  ```
- **Status Codes**: 200 (success), 401 (unauthorized)

### POST /api/v1/tasks
- **Purpose**: Create a new task for user
- **Headers**: Authorization: Bearer {token}
- **Request Body**:
  ```json
  {
    "title": "string (required)",
    "description": "string (optional)",
    "priority": "'low' | 'medium' | 'high' (optional, default 'medium')",
    "due_date": "datetime (optional)",
    "completed": "boolean (optional, default false)"
  }
  ```
- **Response**:
  ```json
  {
    "id": "integer",
    "title": "string",
    "description": "string (optional)",
    "priority": "'low' | 'medium' | 'high'",
    "due_date": "datetime (optional)",
    "completed": "boolean",
    "owner_id": "integer",
    "created_at": "datetime",
    "updated_at": "datetime"
  }
  ```
- **Status Codes**: 201 (created), 401 (unauthorized)

### GET /api/v1/tasks/{id}
- **Purpose**: Get a specific task by ID
- **Headers**: Authorization: Bearer {token}
- **Response**: Same as POST response
- **Status Codes**: 200 (success), 401 (unauthorized), 404 (not found)

### PUT /api/v1/tasks/{id}
- **Purpose**: Update a specific task
- **Headers**: Authorization: Bearer {token}
- **Request Body**:
  ```json
  {
    "title": "string (optional)",
    "description": "string (optional)",
    "priority": "'low' | 'medium' | 'high' (optional)",
    "due_date": "datetime (optional)",
    "completed": "boolean (optional)"
  }
  ```
- **Response**: Same as POST response
- **Status Codes**: 200 (success), 401 (unauthorized), 404 (not found)

### DELETE /api/v1/tasks/{id}
- **Purpose**: Delete a specific task
- **Headers**: Authorization: Bearer {token}
- **Response**:
  ```json
  {
    "message": "Task deleted successfully"
  }
  ```
- **Status Codes**: 200 (success), 401 (unauthorized), 404 (not found)