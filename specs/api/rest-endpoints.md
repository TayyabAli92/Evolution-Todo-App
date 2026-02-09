# REST API Endpoints — Hackathon Todo

## Authentication

- All endpoints require: `Authorization: Bearer <JWT>`
- On auth failure: `401` + `WWW-Authenticate: Bearer`
- `{user_id}` in the path MUST match the authenticated user id from the token claims (otherwise `403`)

## Endpoints (stable contract)

### List tasks
- **Method/Route**: `GET /api/{user_id}/tasks`
- **Response**: `200` array of TaskRead

### Create task
- **Method/Route**: `POST /api/{user_id}/tasks`
- **Request**: TaskCreate
- **Response**: `201` TaskRead

### Get task
- **Method/Route**: `GET /api/{user_id}/tasks/{id}`
- **Response**: `200` TaskRead

### Update task
- **Method/Route**: `PUT /api/{user_id}/tasks/{id}`
- **Request**: TaskUpdate (same fields as create, all optional except title if required by spec)
- **Response**: `200` TaskRead

### Delete task
- **Method/Route**: `DELETE /api/{user_id}/tasks/{id}`
- **Response**: `204`

### Mark complete
- **Method/Route**: `PATCH /api/{user_id}/tasks/{id}/complete`
- **Response**: `200` TaskRead

## Models (conceptual)

### TaskCreate
- `title` (string, required)
- `description` (string, optional)
- `priority` (optional)
- `category_id` (optional)
- `due_at` (optional)
- `recurrence_rule` (optional)

### TaskRead
- `id`
- `user_id`
- `title`
- `description`
- `is_complete`
- `priority`
- `category_id`
- `due_at`
- `recurrence_rule`
- `created_at`
- `updated_at`

## Error behavior

- `400`: validation error
- `401`: missing/invalid token
- `403`: authenticated but user_id mismatch / not owner
- `404`: resource not found (within user scope)
- `409`: conflict (e.g., duplicate category name)
- `500`: server error (no raw DB errors)
