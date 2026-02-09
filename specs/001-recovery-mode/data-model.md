# Data Model: Todo Application

**Feature**: Todo Application Recovery
**Created**: 2026-01-09
**Status**: Complete

## Entity Definitions

### User
**Description**: Represents a registered user in the system

**Fields**:
- `id`: UUID - Primary identifier for the user
- `email`: String (unique) - User's email address for login
- `password_hash`: String - Hashed password using secure algorithm
- `first_name`: String (optional) - User's first name
- `last_name`: String (optional) - User's last name
- `is_active`: Boolean - Whether the account is active
- `created_at`: DateTime - Account creation timestamp
- `updated_at`: DateTime - Last update timestamp

**Relationships**:
- One-to-Many: User → Todos (user owns multiple todos)
- One-to-Many: User → Categories (user owns multiple categories)

### Todo
**Description**: Represents a task that a user needs to complete

**Fields**:
- `id`: UUID - Primary identifier for the todo
- `title`: String - Brief title of the task
- `description`: Text (optional) - Detailed description of the task
- `status`: Enum (pending, in_progress, completed) - Current status of the task
- `priority`: Enum (low, medium, high) - Priority level of the task
- `due_date`: DateTime (optional) - Deadline for the task
- `category_id`: UUID (foreign key, optional) - Associated category
- `user_id`: UUID (foreign key) - Owner of the todo
- `created_at`: DateTime - Creation timestamp
- `updated_at`: DateTime - Last update timestamp
- `completed_at`: DateTime (optional) - Timestamp when task was completed

**Relationships**:
- Many-to-One: Todo → User (todo belongs to one user)
- Many-to-One: Todo → Category (todo belongs to one category, optional)

### Category
**Description**: Represents a grouping mechanism for organizing todos

**Fields**:
- `id`: UUID - Primary identifier for the category
- `name`: String - Name of the category
- `color`: String (optional) - Color code for visual identification
- `user_id`: UUID (foreign key) - Owner of the category
- `created_at`: DateTime - Creation timestamp
- `updated_at`: DateTime - Last update timestamp

**Relationships**:
- Many-to-One: Category → User (category belongs to one user)
- One-to-Many: Category → Todos (category contains multiple todos)

### Session
**Description**: Represents an authenticated user session

**Fields**:
- `id`: UUID - Primary identifier for the session
- `token`: String (indexed) - JWT token value
- `user_id`: UUID (foreign key) - Associated user
- `expires_at`: DateTime - Expiration timestamp
- `created_at`: DateTime - Creation timestamp
- `last_accessed_at`: DateTime - Last access timestamp
- `is_active`: Boolean - Whether the session is still valid

**Relationships**:
- Many-to-One: Session → User (session belongs to one user)

## Validation Rules

### User Validation
- Email must be valid email format
- Email must be unique across all users
- Password must meet minimum security requirements (length, complexity)
- Cannot have duplicate emails

### Todo Validation
- Title is required and must be 1-200 characters
- Status must be one of: pending, in_progress, completed
- Priority must be one of: low, medium, high
- Due date must be in the future (if provided)
- User can only access their own todos
- Category must belong to the same user

### Category Validation
- Name is required and must be 1-100 characters
- User can only access their own categories
- Category must belong to the same user as the todo

## State Transitions

### Todo Status Transitions
- `pending` → `in_progress`: When user starts working on task
- `in_progress` → `completed`: When user finishes task
- `completed` → `pending`: When user needs to reopen task
- `in_progress` → `pending`: When user stops working on task

## Indexes
- User.email: Unique index for fast lookup
- Todo.user_id: Index for user-specific queries
- Todo.status: Index for status-based filtering
- Todo.due_date: Index for date-based queries
- Todo.category_id: Index for category-based queries
- Session.token: Unique index for token validation
- Session.expires_at: Index for cleanup queries