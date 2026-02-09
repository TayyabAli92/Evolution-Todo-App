# Quickstart: Todo API Operations

## Prerequisites
- Backend server running on http://localhost:8000
- Valid JWT authentication token
- Frontend configured with NEXT_PUBLIC_API_BASE_URL

## Todo API Endpoints

### Authentication Required
All Todo endpoints require a valid JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

### GET /api/v1/todos/
Retrieve user's todos with pagination support
- **Method**: GET
- **Query Parameters**:
  - skip: integer (default: 0) - Number of records to skip
  - limit: integer (default: 100) - Maximum number of records to return
- **Response**: Array of TodoItemPublic objects
- **Example**: GET /api/v1/todos/?skip=0&limit=10

### POST /api/v1/todos/
Create a new todo for the authenticated user
- **Method**: POST
- **Request Body**: TodoItemCreate object
- **Required Fields**: title
- **Response**: Created TodoItemPublic object
- **Example**:
```json
{
  "title": "Sample Todo",
  "description": "Description of the task",
  "is_completed": false,
  "priority": "medium",
  "due_date": "2023-12-31T10:00:00"
}
```

### GET /api/v1/todos/{id}
Retrieve a specific todo by ID
- **Method**: GET
- **Path Parameter**: id (UUID)
- **Response**: TodoItemPublic object
- **Authorization**: User must own the requested todo

### PUT /api/v1/todos/{id}
Update an existing todo
- **Method**: PUT
- **Path Parameter**: id (UUID)
- **Request Body**: TodoItemUpdate object
- **Response**: Updated TodoItemPublic object
- **Authorization**: User must own the todo being updated

### DELETE /api/v1/todos/{id}
Delete a specific todo
- **Method**: DELETE
- **Path Parameter**: id (UUID)
- **Response**: Success message
- **Authorization**: User must own the todo being deleted

### PATCH /api/v1/todos/{id}/complete
Mark a todo as complete/incomplete
- **Method**: PATCH
- **Path Parameter**: id (UUID)
- **Query Parameter**: is_completed (boolean, default: true)
- **Response**: Updated TodoItemPublic object
- **Authorization**: User must own the todo

## Error Responses
- **401 Unauthorized**: Invalid or missing JWT token
- **403 Forbidden**: User does not have permission to access the resource
- **404 Not Found**: Requested todo does not exist
- **422 Validation Error**: Request body does not match expected schema

## Frontend Integration
The frontend API client in `frontend/src/lib/api.ts` handles:
- JWT token inclusion in requests
- Error handling and response parsing
- Type safety for all Todo operations