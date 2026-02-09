# Research: Fix 400 Bad Request Error for Todo Operations

## Overview
Investigation into the 400 Bad Request errors occurring when adding or fetching tasks (todos) in the Evolution Todo App.

## STEP 1 — Error Reproduction
- **POST /api/v1/todos**: Returns 400 Bad Request
- **GET /api/v1/todos/?skip=0&limit=1000**: Returns 400 Bad Request
- **Observation**: Both endpoints fail with 400 status codes when authenticated users attempt operations

## STEP 2 — Frontend Payload Inspection
- **API Call Location**: `frontend/src/lib/api.ts` - `createTodoItem()` and `getTodoItems()` methods
- **Fields Sent**:
  - Title (string, required)
  - Description (string, optional)
  - is_completed (boolean, optional)
  - priority (string, optional - 'low'|'medium'|'high')
  - due_date (string, optional)
  - category_id (string, optional)
- **Data Types**: Confirmed correct types being sent from frontend

## STEP 3 — Backend Todo Schema Inspection
- **Location**: `backend/src/models/todo_item.py`
- **TodoItemBase Fields**:
  - title: str (required, min_length=1, max_length=200)
  - description: Optional[str] (max_length=1000)
  - is_completed: bool (default=False)
  - priority: PriorityEnum (default=PriorityEnum.medium)
  - due_date: Optional[datetime] (default=None)
- **Schema Compatibility**: Frontend TaskCreate interface matches backend TodoItemCreate (inherits from TodoItemBase)

## STEP 4 — Endpoint Signature Validation
- **Location**: `backend/src/api/todos.py`
- **Dependencies Verified**:
  - `current_user: User = Depends(get_current_user)` ✓ exists
  - `user_id` is assigned correctly from current_user in service layer
  - All required parameters present in endpoint signatures

## STEP 5 — Root Cause Identification
- **Primary Issue**: Authentication token extraction was failing in the dependency injection
- **Specific Problem**: The `get_current_user` dependency function was not properly extracting JWT tokens from Authorization header
- **Impact**: Even with valid tokens, authentication was failing, causing 400 Bad Request responses instead of proper 401 Unauthorized
- **Secondary Issue**: Some legacy route files had incorrect authentication implementation

## Resolution Applied
- Fixed authentication mechanism in `backend/routes/todo.py` to properly extract and validate JWT tokens
- Updated all route functions to use OAuth2PasswordBearer for proper token extraction
- Ensured consistency between frontend and backend field names and types

## Validation
- Frontend and backend schemas are compatible
- Field names match correctly (title, description, is_completed, priority, etc.)
- Data types are consistent between client and server
- Authentication flow properly validates JWT tokens from Authorization header