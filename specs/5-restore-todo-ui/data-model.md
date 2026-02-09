# Data Model: Todo Operations

## Todo Entity

### TodoItemBase
- **title**: str (required, min_length=1, max_length=200)
- **description**: Optional[str] (max_length=1000)
- **is_completed**: bool (default=False)
- **priority**: PriorityEnum (default=PriorityEnum.medium, values: low, medium, high)
- **due_date**: Optional[datetime] (default=None)

### TodoItem (extends TodoItemBase)
- **id**: UUID (primary key, auto-generated)
- **user_id**: int (foreign key to user)
- **created_at**: datetime (auto-generated)
- **updated_at**: datetime (auto-generated)
- **relationships**: user (back_populates todo_items)

### TodoItemCreate (inherits TodoItemBase)
- All fields from TodoItemBase
- No additional fields required

### TodoItemUpdate
- **title**: Optional[str] (min_length=1, max_length=200)
- **description**: Optional[str] (max_length=1000)
- **is_completed**: Optional[bool]
- **priority**: Optional[PriorityEnum]
- **due_date**: Optional[datetime]

### TodoItemPublic (inherits TodoItemBase)
- All fields from TodoItemBase
- **id**: UUID
- **user_id**: int
- **created_at**: datetime
- **updated_at**: datetime

## User Entity (for reference)
- **id**: int (primary key)
- **email**: str (unique)
- **todo_items**: List[TodoItem] (relationship)

## Validation Rules
- Title must be 1-200 characters
- Description must be max 1000 characters if provided
- Priority must be one of: low, medium, high
- User must be authenticated to create/read/update/delete todos
- Users can only access their own todos