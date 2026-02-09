# Data Model: Todo App Critical Fixes

## User Entity
- **Fields**:
  - id (UUID, primary key)
  - email (string, unique, required)
  - password_hash (string, required)
  - name (string, optional)
  - created_at (timestamp)
  - updated_at (timestamp)
  - is_active (boolean, default: true)
- **Validation rules**:
  - Email must be valid format
  - Password must meet security requirements
  - Email must be unique
- **Relationships**:
  - One-to-many with TodoItem (user has many todo items)

## TodoItem Entity
- **Fields**:
  - id (UUID, primary key)
  - title (string, required)
  - description (text, optional)
  - is_completed (boolean, default: false)
  - priority (enum: low, medium, high, default: medium)
  - due_date (datetime, optional)
  - user_id (UUID, foreign key to User)
  - created_at (timestamp)
  - updated_at (timestamp)
- **Validation rules**:
  - Title must not be empty
  - Priority must be one of allowed values
  - Due date must be in valid format if provided
- **Relationships**:
  - Many-to-one with User (todo item belongs to one user)

## Session Entity
- **Fields**:
  - id (UUID, primary key)
  - user_id (UUID, foreign key to User)
  - token (string, unique, required)
  - expires_at (datetime, required)
  - created_at (timestamp)
  - last_accessed_at (timestamp)
- **Validation rules**:
  - Token must be unique
  - Expiration date must be in the future
- **Relationships**:
  - Many-to-one with User (session belongs to one user)