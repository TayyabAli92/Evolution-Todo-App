from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlmodel import Session, select
from typing import List, Optional
from datetime import datetime, timezone
from app.database import get_session
from app.models import Task, User
from app.models.schemas import TaskCreate, TaskUpdate, TaskResponse, MessageResponse
from app.auth import get_current_user


router = APIRouter(prefix="/tasks", tags=["Tasks"])


def tags_to_string(tags: Optional[List[str]]) -> Optional[str]:
    """Convert list of tags to comma-separated string"""
    if tags:
        return ",".join(tags)
    return None


def string_to_tags(tags_str: Optional[str]) -> Optional[List[str]]:
    """Convert comma-separated string to list of tags"""
    if tags_str:
        return [tag.strip() for tag in tags_str.split(",") if tag.strip()]
    return None


@router.post("/", response_model=TaskResponse, status_code=status.HTTP_201_CREATED)
async def create_task(
    task_data: TaskCreate,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Create a new task for the authenticated user."""
    tags_str = tags_to_string(task_data.tags)

    new_task = Task(
        user_id=current_user.id,
        title=task_data.title,
        description=task_data.description,
        due_date=task_data.due_date,
        priority=task_data.priority,
        tags=tags_str,
        recursion_pattern=task_data.recursion_pattern,
        completed=False,
        created_at=datetime.now(timezone.utc),
        updated_at=datetime.now(timezone.utc)
    )

    session.add(new_task)
    session.commit()
    session.refresh(new_task)

    response_data = TaskResponse.model_validate(new_task)
    response_data.tags = string_to_tags(new_task.tags)

    return response_data


@router.get("/", response_model=List[TaskResponse])
async def get_tasks(
    completed: Optional[bool] = Query(None),
    priority: Optional[str] = Query(None),
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Get all tasks for the authenticated user."""
    statement = select(Task).where(Task.user_id == current_user.id)

    if completed is not None:
        statement = statement.where(Task.completed == completed)

    if priority:
        statement = statement.where(Task.priority == priority)

    statement = statement.order_by(Task.created_at.desc())

    tasks = session.exec(statement).all()

    response_tasks = []
    for task in tasks:
        task_response = TaskResponse.model_validate(task)
        task_response.tags = string_to_tags(task.tags)
        response_tasks.append(task_response)

    return response_tasks


@router.get("/{task_id}", response_model=TaskResponse)
async def get_task(
    task_id: int,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Get a specific task by ID."""
    statement = select(Task).where(Task.id == task_id, Task.user_id == current_user.id)
    task = session.exec(statement).first()

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    task_response = TaskResponse.model_validate(task)
    task_response.tags = string_to_tags(task.tags)

    return task_response


@router.put("/{task_id}", response_model=TaskResponse)
async def update_task(
    task_id: int,
    task_data: TaskUpdate,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Update an existing task."""
    statement = select(Task).where(Task.id == task_id, Task.user_id == current_user.id)
    task = session.exec(statement).first()

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    update_data = task_data.model_dump(exclude_unset=True)

    if "tags" in update_data and update_data["tags"] is not None:
        update_data["tags"] = tags_to_string(update_data["tags"])

    for key, value in update_data.items():
        setattr(task, key, value)

    task.updated_at = datetime.now(timezone.utc)

    session.add(task)
    session.commit()
    session.refresh(task)

    task_response = TaskResponse.model_validate(task)
    task_response.tags = string_to_tags(task.tags)

    return task_response


@router.patch("/{task_id}/toggle", response_model=TaskResponse)
async def toggle_task_completion(
    task_id: int,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Toggle task completion status."""
    statement = select(Task).where(Task.id == task_id, Task.user_id == current_user.id)
    task = session.exec(statement).first()

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    task.completed = not task.completed
    task.updated_at = datetime.now(timezone.utc)

    session.add(task)
    session.commit()
    session.refresh(task)

    task_response = TaskResponse.model_validate(task)
    task_response.tags = string_to_tags(task.tags)

    return task_response


@router.delete("/{task_id}", response_model=MessageResponse)
async def delete_task(
    task_id: int,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Delete a task."""
    statement = select(Task).where(Task.id == task_id, Task.user_id == current_user.id)
    task = session.exec(statement).first()

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    session.delete(task)
    session.commit()

    return {"message": "Task deleted successfully"}