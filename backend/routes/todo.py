from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select
from typing import Optional, List
import os
from datetime import datetime
from uuid import UUID, uuid4

from db.session import get_session
from models.user import User
from models.todo import TodoItem, TodoItemCreate, TodoItemUpdate
from fastapi.security import OAuth2PasswordBearer
from services.auth_service import get_current_user, get_user_by_email

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

def get_current_user_dependency(token: str = Depends(oauth2_scheme), db: Session = Depends(get_session)):
    """
    Dependency to get the current user from the token
    """
    # Decode the token to get the email
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )

    # Remove Bearer prefix if present
    if token.startswith("Bearer "):
        token = token[7:]

    try:
        from services.auth_service import SECRET_KEY, ALGORITHM
        import jwt.exceptions

        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise credentials_exception
    except jwt.exceptions.PyJWTError:
        raise credentials_exception

    # Fetch the user from the database
    user = get_user_by_email(db, email)
    if not user or not user.is_active:
        raise credentials_exception
    return user

router = APIRouter()

@router.get("/", response_model=List[TodoItem])
def get_todos(
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(get_current_user_dependency),
    db: Session = Depends(get_session)
):
    """
    Get list of todos with pagination
    """
    # Filter todos to only show ones belonging to the current user
    # Convert UUID to string for comparison with VARCHAR field
    statement = select(TodoItem).where(TodoItem.user_id == str(current_user.id)).offset(skip).limit(limit)
    result = db.execute(statement)
    todos = result.scalars().all()
    return todos

@router.post("/", response_model=TodoItem)
def create_todo(
    todo: TodoItemCreate,
    current_user: User = Depends(get_current_user_dependency),
    db: Session = Depends(get_session)
):
    """
    Create a new todo
    """
    # Create todo item with the current user as the owner
    todo_item = TodoItem(**todo.dict(), id=str(uuid4()), user_id=str(current_user.id))  # Generate new ID and set user as string

    db.add(todo_item)
    db.commit()
    db.refresh(todo_item)
    return todo_item

@router.get("/{todo_id}", response_model=TodoItem)
def get_todo_by_id(
    todo_id: str,
    current_user: User = Depends(get_current_user_dependency),
    db: Session = Depends(get_session)
):
    """
    Get a specific todo by ID
    """
    todo = db.get(TodoItem, todo_id)
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")

    # Verify that the todo belongs to the current user
    if str(todo.user_id) != str(current_user.id):
        raise HTTPException(status_code=403, detail="Not authorized to access this todo")

    return todo

@router.put("/{todo_id}", response_model=TodoItem)
def update_todo(
    todo_id: str,
    todo_update: TodoItemUpdate,
    current_user: User = Depends(get_current_user_dependency),
    db: Session = Depends(get_session)
):
    """
    Update a specific todo
    """
    todo = db.get(TodoItem, todo_id)
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")

    # Verify that the todo belongs to the current user
    if str(todo.user_id) != str(current_user.id):
        raise HTTPException(status_code=403, detail="Not authorized to update this todo")

    update_data = todo_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(todo, field, value)

    db.add(todo)
    db.commit()
    db.refresh(todo)
    return todo

@router.delete("/{todo_id}")
def delete_todo(
    todo_id: str,
    current_user: User = Depends(get_current_user_dependency),
    db: Session = Depends(get_session)
):
    """
    Delete a specific todo
    """
    todo = db.get(TodoItem, todo_id)
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")

    # Verify that the todo belongs to the current user
    if str(todo.user_id) != str(current_user.id):
        raise HTTPException(status_code=403, detail="Not authorized to delete this todo")

    db.delete(todo)
    db.commit()
    return {"message": "Todo deleted successfully"}

@router.patch("/{todo_id}/complete", response_model=TodoItem)
def mark_todo_complete(
    todo_id: str,
    is_completed: bool = True,
    current_user: User = Depends(get_current_user_dependency),
    db: Session = Depends(get_session)
):
    """
    Mark a todo as complete/incomplete
    """
    todo = db.get(TodoItem, todo_id)
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")

    # Verify that the todo belongs to the current user
    if str(todo.user_id) != str(current_user.id):
        raise HTTPException(status_code=403, detail="Not authorized to update this todo")

    todo.is_completed = is_completed
    db.add(todo)
    db.commit()
    db.refresh(todo)
    return todo