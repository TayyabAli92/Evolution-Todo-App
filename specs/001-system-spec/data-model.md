# Data Model: Todo Application

**Feature**: 001-system-spec
**Date**: 2026-01-09

## Entities

### User (external identity)
**Source**: Better Auth

**Stored in our DB**: Not required as a full table initially.

**Identifier**:
- `user_id` (string): stable ID derived from JWT `sub` claim (or equivalent Better Auth user id claim).

---

### Task
Represents a single todo item owned by exactly one user.

**Core fields** (conceptual, DB types to be finalized in schema spec):
- `id` (UUID or int)
- `user_id` (string, required, indexed)
- `title` (string, required)
- `description` (string, optional)
- `is_complete` (boolean, required, default false)
- `priority` (enum or small int, optional)
- `category_id` (nullable FK → Category.id)
- `due_at` (datetime, nullable)
- `recurrence_rule` (string, nullable; e.g., RRULE-like)
- `created_at` (datetime)
- `updated_at` (datetime)

**Validation rules**:
- `title` must be non-empty after trimming.
- `user_id` must always be derived from auth context; never accepted as user input.

**State transitions**:
- Pending → Complete via PATCH complete endpoint.
- Complete → Pending (if supported) would require explicit spec (not assumed).

---

### Category
Groups tasks and is owned by exactly one user.

**Core fields**:
- `id` (UUID or int)
- `user_id` (string, required, indexed)
- `name` (string, required)
- `color` (string, optional)
- `created_at` (datetime)

**Constraints**:
- (`user_id`, `name`) unique to prevent duplicates per user.

---

## Relationships

- User 1 ── * Task (via Task.user_id)
- User 1 ── * Category (via Category.user_id)
- Category 1 ── * Task (optional, via Task.category_id)

## Query scoping (security)

All reads/writes MUST include `WHERE user_id = <authenticated_user_id>`.

## Migration Strategy

- Use migrations (Alembic recommended) with forward-only changes.
- Provide rollback notes per migration (down revision) when feasible.
- Never mutate data across users.