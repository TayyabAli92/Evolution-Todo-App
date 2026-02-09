from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlmodel import Session
from typing import List, Optional
from uuid import UUID
from ..db.database import get_session
from ..models.todo_item import TodoItemCreate, TodoItemUpdate, TodoItemPublic
from ..services.todo_service import todo_service
from ..middleware.auth import get_current_user
from ..models.user import User

router = APIRouter(prefix="/todos", tags=["Todos"])

@router.get("/", response_model=List[TodoItemPublic])
async def get_todo_items(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=100),
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
) -> List[TodoItemPublic]:
    """Get todo items for the current user."""
    todo_items = await todo_service.get_todo_items_by_user(
        session=session,
        user_id=current_user.id,
        skip=skip,
        limit=limit
    )
    return todo_items

@router.post("/", response_model=TodoItemPublic)
async def create_todo_item(
    todo_item_create: TodoItemCreate,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
) -> TodoItemPublic:
    """Create a new todo item for the current user."""
    try:
        return await todo_service.create_todo_item(
            session=session,
            todo_item_create=todo_item_create,
            user_id=current_user.id
        )
    except Exception as e:
        # Log the error for debugging
        print(f"Error creating todo item: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail={
                "success": False,
                "error": "An error occurred while creating the todo item",
                "message": str(e)
            }
        )

@router.get("/{todo_item_id}", response_model=TodoItemPublic)
async def get_todo_item(
    todo_item_id: UUID,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
) -> TodoItemPublic:
    """Get a specific todo item by ID for the current user."""
    todo_item = await todo_service.get_todo_item_by_id(
        session=session,
        todo_item_id=todo_item_id,
        user_id=current_user.id
    )

    if not todo_item:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo item not found"
        )

    return todo_item

@router.put("/{todo_item_id}", response_model=TodoItemPublic)
async def update_todo_item(
    todo_item_id: UUID,
    todo_item_update: TodoItemUpdate,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
) -> TodoItemPublic:
    """Update a specific todo item for the current user."""
    updated_todo_item = await todo_service.update_todo_item(
        session=session,
        todo_item_id=todo_item_id,
        todo_item_update=todo_item_update,
        user_id=current_user.id
    )

    if not updated_todo_item:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo item not found or not owned by user"
        )

    return updated_todo_item

@router.delete("/{todo_item_id}")
async def delete_todo_item(
    todo_item_id: UUID,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
) -> dict:
    """Delete a specific todo item for the current user."""
    success = await todo_service.delete_todo_item(
        session=session,
        todo_item_id=todo_item_id,
        user_id=current_user.id
    )

    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo item not found or not owned by user"
        )

    return {"message": "Todo item deleted successfully"}

@router.patch("/{todo_item_id}/complete")
async def mark_todo_item_complete(
    todo_item_id: UUID,
    is_completed: bool = True,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
) -> TodoItemPublic:
    """Mark a specific todo item as complete or incomplete."""
    updated_todo_item = await todo_service.mark_todo_item_complete(
        session=session,
        todo_item_id=todo_item_id,
        user_id=current_user.id,
        is_completed=is_completed
    )

    if not updated_todo_item:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo item not found or not owned by user"
        )

    return updated_todo_item