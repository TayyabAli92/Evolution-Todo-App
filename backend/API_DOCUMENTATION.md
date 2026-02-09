# API Documentation: Hackathon Todo API

## Base URL

All endpoints are relative to the base URL:
- **Development**: `http://localhost:8000`
- **Production**: `https://yourdomain.com`

## Authentication

The API uses JWT (JSON Web Token) authentication. To access protected endpoints:

1. Register a user via `POST /auth/signup`
2. Login via `POST /auth/login` to get an access token
3. Include the token in the Authorization header for subsequent requests:
   ```
   Authorization: Bearer <access_token>
   ```

### Token Information
- **Algorithm**: HS256
- **Expiration**: 30 minutes (configurable in environment)
- **Header Format**: `Authorization: Bearer <token>`

## Endpoints

### Authentication Endpoints

#### POST /auth/signup
Register a new user account.

**Request Body**:
```json
{
  "username": "string (3-50 chars)",
  "email": "valid email address",
  "password": "string (min 6 chars)"
}
```

**Response** (201 Created):
```json
{
  "id": 1,
  "username": "string",
  "email": "string"
}
```

**Error Responses**:
- `400 Bad Request`: Username or email already exists
- `422 Unprocessable Entity`: Validation error

#### POST /auth/login
Authenticate user and return JWT token.

**Request Body**:
```json
{
  "username": "string",
  "password": "string"
}
```

**Response** (200 OK):
```json
{
  "access_token": "jwt token string",
  "token_type": "bearer"
}
```

**Error Responses**:
- `401 Unauthorized`: Invalid credentials

#### GET /auth/me
Get current authenticated user information.

**Headers**:
```
Authorization: Bearer <access_token>
```

**Response** (200 OK):
```json
{
  "id": 1,
  "username": "string",
  "email": "string"
}
```

**Error Responses**:
- `401 Unauthorized`: Invalid or expired token

### Task Management Endpoints

#### POST /tasks/
Create a new task for the authenticated user.

**Headers**:
```
Authorization: Bearer <access_token>
```

**Request Body**:
```json
{
  "title": "string (1-200 chars)",
  "description": "string (optional, max 1000 chars)",
  "due_date": "ISO 8601 datetime string (optional)",
  "priority": "High | Medium | Low (default: Medium)",
  "tags": ["string", ...] (optional),
  "recursion_pattern": "string (optional, max 100 chars)"
}
```

**Response** (201 Created):
```json
{
  "id": 1,
  "user_id": 1,
  "title": "string",
  "description": "string",
  "due_date": "ISO 8601 datetime string",
  "priority": "High | Medium | Low",
  "tags": ["string", ...],
  "recursion_pattern": "string",
  "completed": false,
  "created_at": "ISO 8601 datetime string",
  "updated_at": "ISO 8601 datetime string"
}
```

**Error Responses**:
- `401 Unauthorized`: Invalid token
- `422 Unprocessable Entity`: Validation error

#### GET /tasks/
Get all tasks for the authenticated user.

**Headers**:
```
Authorization: Bearer <access_token>
```

**Query Parameters** (optional):
- `completed`: boolean - Filter by completion status
- `priority`: string - Filter by priority level (High, Medium, Low)

**Examples**:
- `GET /tasks/`
- `GET /tasks/?completed=false`
- `GET /tasks/?priority=High`
- `GET /tasks/?completed=false&priority=High`

**Response** (200 OK):
```json
[
  {
    "id": 1,
    "user_id": 1,
    "title": "string",
    "description": "string",
    "due_date": "ISO 8601 datetime string",
    "priority": "High | Medium | Low",
    "tags": ["string", ...],
    "recursion_pattern": "string",
    "completed": false,
    "created_at": "ISO 8601 datetime string",
    "updated_at": "ISO 8601 datetime string"
  }
]
```

**Error Responses**:
- `401 Unauthorized`: Invalid token

#### GET /tasks/{id}
Get a specific task by ID.

**Path Parameter**:
- `id`: integer - Task ID

**Headers**:
```
Authorization: Bearer <access_token>
```

**Response** (200 OK):
```json
{
  "id": 1,
  "user_id": 1,
  "title": "string",
  "description": "string",
  "due_date": "ISO 8601 datetime string",
  "priority": "High | Medium | Low",
  "tags": ["string", ...],
  "recursion_pattern": "string",
  "completed": false,
  "created_at": "ISO 8601 datetime string",
  "updated_at": "ISO 8601 datetime string"
}
```

**Error Responses**:
- `401 Unauthorized`: Invalid token
- `404 Not Found`: Task not found or doesn't belong to user

#### PUT /tasks/{id}
Update an existing task.

**Path Parameter**:
- `id`: integer - Task ID

**Headers**:
```
Authorization: Bearer <access_token>
```

**Request Body** (all fields optional):
```json
{
  "title": "string (1-200 chars)",
  "description": "string (max 1000 chars)",
  "due_date": "ISO 8601 datetime string",
  "priority": "High | Medium | Low",
  "tags": ["string", ...],
  "recursion_pattern": "string (max 100 chars)",
  "completed": boolean
}
```

**Response** (200 OK):
```json
{
  "id": 1,
  "user_id": 1,
  "title": "string",
  "description": "string",
  "due_date": "ISO 8601 datetime string",
  "priority": "High | Medium | Low",
  "tags": ["string", ...],
  "recursion_pattern": "string",
  "completed": true,
  "created_at": "ISO 8601 datetime string",
  "updated_at": "ISO 8601 datetime string"
}
```

**Error Responses**:
- `401 Unauthorized`: Invalid token
- `404 Not Found`: Task not found or doesn't belong to user
- `422 Unprocessable Entity`: Validation error

#### PATCH /tasks/{id}/toggle
Toggle task completion status.

**Path Parameter**:
- `id`: integer - Task ID

**Headers**:
```
Authorization: Bearer <access_token>
```

**Response** (200 OK):
```json
{
  "id": 1,
  "user_id": 1,
  "title": "string",
  "description": "string",
  "due_date": "ISO 8601 datetime string",
  "priority": "High | Medium | Low",
  "tags": ["string", ...],
  "recursion_pattern": "string",
  "completed": true,
  "created_at": "ISO 8601 datetime string",
  "updated_at": "ISO 8601 datetime string"
}
```

**Error Responses**:
- `401 Unauthorized`: Invalid token
- `404 Not Found`: Task not found or doesn't belong to user

#### DELETE /tasks/{id}
Delete a task.

**Path Parameter**:
- `id`: integer - Task ID

**Headers**:
```
Authorization: Bearer <access_token>
```

**Response** (200 OK):
```json
{
  "message": "Task deleted successfully"
}
```

**Error Responses**:
- `401 Unauthorized`: Invalid token
- `404 Not Found`: Task not found or doesn't belong to user

### Utility Endpoints

#### GET /
Root endpoint with API information.

**Response** (200 OK):
```json
{
  "message": "Welcome to Hackathon Todo API",
  "version": "2.0.0",
  "database": "Neon PostgreSQL"
}
```

#### GET /health
Health check endpoint.

**Response** (200 OK):
```json
{
  "status": "healthy"
}
```

## Error Responses

All error responses follow the same format:

```json
{
  "detail": "Error message here"
}
```

### Common HTTP Status Codes

- `200 OK`: Request successful
- `201 Created`: Resource successfully created
- `400 Bad Request`: Client error (e.g., duplicate username/email)
- `401 Unauthorized`: Authentication required or invalid
- `404 Not Found`: Resource not found
- `422 Unprocessable Entity`: Validation error
- `500 Internal Server Error`: Server error

## Security Features

- Passwords are hashed using bcrypt before storage
- JWT tokens are validated with expiration checks
- User isolation: Users can only access their own tasks
- Input validation using Pydantic models
- SQL injection prevention through SQLModel ORM
- Rate limiting (to be implemented)

## Testing Examples (cURL)

### Register a new user:
```bash
curl -X POST "http://localhost:8000/auth/signup" \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "email": "test@example.com", "password": "securepassword123"}'
```

### Login to get JWT token:
```bash
curl -X POST "http://localhost:8000/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "password": "securepassword123"}'
```

### Create a task:
```bash
curl -X POST "http://localhost:8000/tasks/" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title": "Sample task", "description": "A sample task description", "priority": "High"}'
```

### Get all tasks:
```bash
curl -X GET "http://localhost:8000/tasks/" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Update a task:
```bash
curl -X PUT "http://localhost:8000/tasks/1" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title": "Updated task title", "completed": true}'
```

## Database Schema Reference

### Users Table
- `id`: Integer, Primary Key, Auto Increment
- `username`: String(50), Unique, Indexed
- `email`: String(100), Unique, Indexed
- `password`: String(255), Hashed

### Tasks Table
- `id`: Integer, Primary Key, Auto Increment
- `user_id`: Integer, Foreign Key → users.id, Indexed
- `title`: String(200), Not Null
- `description`: String(1000), Nullable
- `due_date`: DateTime, Nullable
- `priority`: Enum('High', 'Medium', 'Low'), Default 'Medium'
- `tags`: String(500), Nullable (comma-separated)
- `recursion_pattern`: String(100), Nullable
- `completed`: Boolean, Default False
- `created_at`: DateTime, Auto-generated
- `updated_at`: DateTime, Auto-updated

### Sessions Table
- `id`: Integer, Primary Key, Auto Increment
- `user_id`: Integer, Foreign Key → users.id, Indexed
- `token`: String(500), Indexed
- `metadata`: String(1000), Nullable (JSON)
- `expiry`: DateTime, Indexed
- `created_at`: DateTime, Auto-generated