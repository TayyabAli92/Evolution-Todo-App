# Data Model: Neon Database Integration

## Overview

This document defines the database schema and data relationships for the todo application with Neon PostgreSQL integration. The design emphasizes security, data isolation, and efficient querying.

## Entity Definitions

### User Entity

**Purpose**: Stores user authentication information and account details

**Fields**:
- `id`: Integer, Primary Key, Auto Increment
- `username`: String(50), Unique, Indexed, Not Null
- `email`: String(100), Unique, Indexed, Not Null
- `password`: String(255), Not Null (hashed with bcrypt)

**Constraints**:
- Unique constraint on username
- Unique constraint on email
- Index on username for fast lookups
- Index on email for fast lookups

**Relationships**:
- One-to-many with tasks table (cascade delete)
- One-to-many with sessions table (cascade delete)

**Validation Rules**:
- Username: 3-50 characters, alphanumeric and underscores only
- Email: Valid email format
- Password: Minimum 6 characters (before hashing)

### Task Entity

**Purpose**: Stores user tasks/todos with metadata and status

**Fields**:
- `id`: Integer, Primary Key, Auto Increment
- `user_id`: Integer, Foreign Key → users.id, Not Null
- `title`: String(200), Not Null
- `description`: String(1000), Nullable
- `due_date`: DateTime, Nullable
- `priority`: Enum('High', 'Medium', 'Low'), Default 'Medium'
- `tags`: String(500), Nullable (comma-separated list)
- `recursion_pattern`: String(100), Nullable
- `completed`: Boolean, Default False, Not Null
- `created_at`: DateTime, Not Null (auto-generated)
- `updated_at`: DateTime, Not Null (auto-updated)

**Constraints**:
- Foreign key constraint: user_id REFERENCES users(id) ON DELETE CASCADE
- Index on user_id for fast user-based queries
- Index on completed for filtering
- Index on created_at for sorting

**Validation Rules**:
- Title: 1-200 characters
- Description: 0-1000 characters
- Due date: Must be in the future if provided
- Priority: Must be one of 'High', 'Medium', 'Low'

**State Transitions**:
- `completed = false` → `completed = true` (via toggle endpoint)
- `completed = true` → `completed = false` (via toggle endpoint)

### Session Entity

**Purpose**: Tracks JWT sessions and manages token lifecycle

**Fields**:
- `id`: Integer, Primary Key, Auto Increment
- `user_id`: Integer, Foreign Key → users.id, Not Null
- `token`: String(500), Not Null (hashed token)
- `metadata`: String(1000), Nullable (JSON string for additional data)
- `expiry`: DateTime, Not Null
- `created_at`: DateTime, Not Null (auto-generated)

**Constraints**:
- Foreign key constraint: user_id REFERENCES users(id) ON DELETE CASCADE
- Index on user_id for fast user-based queries
- Index on token for fast token lookups
- Index on expiry for cleanup operations

**Validation Rules**:
- Token: Must be a valid JWT format (after decoding)
- Expiry: Must be in the future
- Metadata: Valid JSON format if provided

## Relationship Diagram

```
Users (1) ←→ (Many) Tasks
  |              |
  |              | (ON DELETE CASCADE)
  |              |
  ↓              ↓
Sessions (Many) ←┘
```

## Business Rules

### User-Task Association
- All tasks must be associated with a user (user_id required)
- Users can only access their own tasks (enforced at application level)
- When a user is deleted, all their tasks are automatically deleted (cascade delete)

### Session Management
- Each JWT token creates a session record
- Sessions expire based on token expiration
- Expired sessions should be cleaned up periodically
- Session metadata can store additional user context

### Data Isolation
- Database queries must filter by user_id to enforce isolation
- Users cannot access other users' data through any endpoint
- Foreign key constraints prevent orphaned records

## Index Strategy

### Primary Indexes
- User table: Primary key on `id`
- Task table: Primary key on `id`
- Session table: Primary key on `id`

### Secondary Indexes
- User table: Unique index on `username`, unique index on `email`
- Task table: Index on `user_id`, index on `completed`, index on `created_at`
- Session table: Index on `user_id`, index on `token`, index on `expiry`

## Security Considerations

### Password Storage
- Passwords are stored as bcrypt hashes, never in plain text
- Hashing occurs before database insertion
- Verification happens using bcrypt comparison

### Token Security
- JWT tokens are stored as hashes in the session table
- Tokens are validated against the stored hash
- Expired tokens are automatically invalidated

### Data Access
- All queries filter by authenticated user ID
- Direct database access bypasses application-level security
- Foreign key constraints prevent unauthorized associations

## Performance Considerations

### Query Optimization
- Indexes on all foreign keys for join performance
- Indexes on frequently queried fields (completed, created_at)
- Composite indexes considered for multi-field queries

### Data Size Limits
- Field length constraints prevent oversized entries
- Text fields have appropriate maximum lengths
- JSON metadata has size limitations

## Audit Trail

### Timestamp Management
- `created_at` set automatically on record creation
- `updated_at` updated automatically on record modification
- Timestamps stored in UTC for consistency
- Used for ordering, filtering, and audit purposes