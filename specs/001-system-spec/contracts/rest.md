# API Contracts (REST) — Hackathon Todo

**Feature**: 001-system-spec
**Date**: 2026-01-08

## Auth

- All endpoints below require:
  - `Authorization: Bearer <JWT>`
- On auth failure:
  - Status `401`
  - Include `WWW-Authenticate: Bearer`

## Stable Endpoints (Contract Law)

### List tasks
- **Method/Route**: `GET /api/{user_id}/tasks`
- **Notes**: `user_id` in path MUST match authenticated user; otherwise `403` (or `404` if choosing not to reveal existence).

### Create task
- **Method/Route**: `POST /api/{user_id}/tasks`

### Get task
- **Method/Route**: `GET /api/{user_id}/tasks/{id}`

### Update task
- **Method/Route**: `PUT /api/{user_id}/tasks/{id}`

### Delete task
- **Method/Route**: `DELETE /api/{user_id}/tasks/{id}`

### Mark complete
- **Method/Route**: `PATCH /api/{user_id}/tasks/{id}/complete`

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

## Error Taxonomy

- `400`: invalid request payload (validation)
- `401`: missing/invalid token
- `403`: authenticated but not owner / user_id mismatch
- `404`: task not found (within user scope)
- `409`: conflicts (e.g., duplicate category name)
- `500`: unexpected server error (no raw DB errors leaked)
