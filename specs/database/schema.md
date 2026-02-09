# Database Schema — Hackathon Todo

## Database
- Neon Serverless PostgreSQL

## Ownership and isolation
- All user-scoped tables include `user_id` (string) and MUST be queried with `WHERE user_id = <authenticated_user_id>`.

## Tables

### tasks
- `id` (PK)
- `user_id` (string, indexed, required)
- `title` (string, required)
- `description` (string, nullable)
- `is_complete` (boolean, default false)
- `priority` (nullable)
- `category_id` (nullable FK → categories.id)
- `due_at` (nullable datetime)
- `recurrence_rule` (nullable string)
- `created_at` (datetime)
- `updated_at` (datetime)

### categories
- `id` (PK)
- `user_id` (string, indexed, required)
- `name` (string, required)
- `color` (nullable string)
- `created_at` (datetime)

**Constraints**:
- Unique (`user_id`, `name`)

## Migrations strategy
- Use forward-only schema migrations (Alembic recommended)
- Each migration includes rollback notes
- No cross-user data mutations
