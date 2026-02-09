# Task CRUD Feature Specification

## Overview
The Task CRUD (Create, Read, Update, Delete) functionality forms the core of the Todo application. Users must be able to manage their tasks with rich features including priorities, categories, due dates, and recurring tasks.

## Functional Requirements

### FR-TASK-001: Task Creation
- System MUST allow authenticated users to create new tasks
- System MUST associate each task with the authenticated user's user_id
- System MUST validate required fields (at minimum: title)
- System MUST accept optional fields: description, priority, category, due date, recurrence rule
- System MUST return the created task with all fields and timestamps
- System MUST store tasks in Neon PostgreSQL database
- System MUST enforce user ownership during creation

### FR-TASK-002: Task Reading (List & Get)
- System MUST allow users to retrieve their own tasks only
- System MUST provide endpoint to list all user's tasks with pagination
- System MUST provide endpoint to get a specific task by ID
- System MUST filter all queries by user_id to ensure data isolation
- System MUST return appropriate error (404) when task doesn't exist
- System MUST return appropriate error (403) when user tries to access another user's task

### FR-TASK-003: Task Updates
- System MUST allow users to update their own tasks only
- System MUST validate updated fields before saving
- System MUST prevent users from updating another user's tasks
- System MUST update the updated_at timestamp on modification
- System MUST support partial updates (PATCH operations)
- System MUST return the updated task with all fields

### FR-TASK-004: Task Deletion
- System MUST allow users to delete their own tasks only
- System MUST prevent users from deleting another user's tasks
- System MUST remove the task from the database upon deletion
- System MUST return 204 No Content on successful deletion
- System MUST return appropriate error when task doesn't exist

### FR-TASK-005: Task Completion
- System MUST allow users to mark their tasks as complete/incomplete
- System MUST support toggling completion status
- System MUST update the updated_at timestamp when completion status changes
- System MUST prevent users from modifying another user's task completion status

## Intermediate Features

### FR-INT-001: Priorities
- System MUST support priority levels (e.g., Low, Medium, High, Urgent)
- System MUST allow users to set and modify task priorities
- System MUST support sorting tasks by priority
- System MUST validate priority values against allowed options

### FR-INT-002: Categories
- System MUST allow users to create and manage categories
- System MUST associate tasks with categories (optional)
- System MUST enforce user ownership for categories
- System MUST support filtering tasks by category
- System MUST prevent users from using another user's categories

### FR-INT-003: Search & Filter
- System MUST provide full-text search capability for task titles and descriptions
- System MUST support filtering by completion status, priority, category, and date ranges
- System MUST provide combined search and filter functionality
- System MUST return results sorted by relevance or user preference

### FR-INT-004: Sorting
- System MUST support sorting by various criteria: creation date, due date, priority, title
- System MUST support ascending and descending sort orders
- System MUST allow users to customize their preferred sort order

## Advanced Features

### FR-ADV-001: Recurring Tasks
- System MUST support recurring task patterns using RRULE-like syntax
- System MUST generate future instances of recurring tasks
- System MUST allow users to modify or cancel recurring series
- System MUST handle exceptions to recurring patterns
- System MUST provide interface for managing recurring task settings

### FR-ADV-002: Due Dates & Reminders
- System MUST allow users to set due dates and times for tasks
- System MUST support timezone-aware due dates
- System MUST provide reminder functionality (optional)
- System MUST support recurring reminders for tasks
- System MUST handle overdue task notifications (future enhancement)

## Data Validation Rules

### Required Fields
- `title`: String, non-empty after trimming, maximum length 255 characters

### Optional Fields
- `description`: String, nullable, maximum length 1000 characters
- `priority`: Enum from allowed values ['low', 'medium', 'high', 'urgent'], nullable
- `category_id`: UUID/string referencing user's category, nullable
- `due_at`: ISO 8601 datetime format, nullable
- `recurrence_rule`: String in RRULE format, nullable
- `is_complete`: Boolean, default false

### Constraints
- All user-generated content must be sanitized to prevent XSS
- Title must not be empty or consist only of whitespace
- Category ID must belong to the authenticated user
- Priority values must be from the allowed set
- Date/time formats must be valid ISO 8601

## Error Handling
- `400 Bad Request`: Validation errors for invalid input
- `401 Unauthorized`: Missing or invalid authentication
- `403 Forbidden`: Attempting to access another user's data
- `404 Not Found`: Requested task or category doesn't exist
- `409 Conflict`: Duplicate category names or other conflicts
- `500 Internal Server Error`: Unexpected server errors