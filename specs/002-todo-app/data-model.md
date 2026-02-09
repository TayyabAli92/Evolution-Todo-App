# Data Model: Todo App

## User Entity
- **id**: integer (PK, auto-increment)
- **username**: string (unique, required)
- **email**: string (unique, required)
- **password_hash**: string (required)
- **created_at**: datetime (required)

## Task Entity
- **id**: integer (PK, auto-increment)
- **title**: string (required, max 255 chars)
- **description**: string (optional, max 1000 chars)
- **priority**: enum ['low', 'medium', 'high'] (required, default 'medium')
- **due_date**: datetime (optional)
- **completed**: boolean (required, default false)
- **owner_id**: integer (FK to User.id, required)
- **created_at**: datetime (required)
- **updated_at**: datetime (required)

## Relationships
- User (1) → Task (many): One user can own many tasks
- Task (many) → User (1): Many tasks belong to one user

## Validation Rules
- User: email must be valid email format, username and email must be unique
- Task: title must be 1-255 characters, description max 1000 characters
- Password: must meet strength requirements (min 8 chars, complexity)
- Priority: must be one of 'low', 'medium', 'high'
- Owner ID: must reference existing user

## State Transitions
- Task: completed can transition from false to true or true to false
- User: active/inactive state (if applicable in future enhancements)