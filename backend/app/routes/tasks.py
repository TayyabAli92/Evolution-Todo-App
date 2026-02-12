from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlmodel import Session, select
from typing import List, Optional
from datetime import datetime, timezone
from app.database import get_session
from app.models import Task, User
from app.models.schemas import TaskCreate, TaskUpdate, TaskResponse, MessageResponse
from app.auth import get_current_user
from app.models.models import PriorityEnum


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
    try:
        print(f"[DEBUG] Creating task with data: {task_data.model_dump()}")

        tags_str = tags_to_string(task_data.tags)

        new_task = Task(
            user_id=current_user.id,
            title=task_data.title,
            description=task_data.description,
            due_date=task_data.due_date,
            priority=task_data.priority or PriorityEnum.MEDIUM,
            tags=tags_str,
            recursion_pattern=task_data.recursion_pattern,
            completed=task_data.completed or False,
            created_at=datetime.now(timezone.utc),
            updated_at=datetime.now(timezone.utc)
        )

        session.add(new_task)
        session.commit()
        session.refresh(new_task)

        # Convert task to dict with tags as list for response
        task_dict = {
            "id": new_task.id,
            "user_id": new_task.user_id,
            "title": new_task.title,
            "description": new_task.description,
            "due_date": new_task.due_date,
            "priority": new_task.priority,
            "tags": string_to_tags(new_task.tags),
            "recursion_pattern": new_task.recursion_pattern,
            "completed": new_task.completed,
            "created_at": new_task.created_at,
            "updated_at": new_task.updated_at
        }

        return TaskResponse.model_validate(task_dict)
    except Exception as e:
        print(f"[ERROR] Task creation failed: {str(e)}")
        print(f"[ERROR] Error type: {type(e).__name__}")
        import traceback
        traceback.print_exc()
        raise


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
        task_dict = {
            "id": task.id,
            "user_id": task.user_id,
            "title": task.title,
            "description": task.description,
            "due_date": task.due_date,
            "priority": task.priority,
            "tags": string_to_tags(task.tags),
            "recursion_pattern": task.recursion_pattern,
            "completed": task.completed,
            "created_at": task.created_at,
            "updated_at": task.updated_at
        }
        response_tasks.append(TaskResponse.model_validate(task_dict))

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

    # Convert task to dict with tags as list for response
    task_dict = {
        "id": task.id,
        "user_id": task.user_id,
        "title": task.title,
        "description": task.description,
        "due_date": task.due_date,
        "priority": task.priority,
        "tags": string_to_tags(task.tags),
        "recursion_pattern": task.recursion_pattern,
        "completed": task.completed,
        "created_at": task.created_at,
        "updated_at": task.updated_at
    }

    return TaskResponse.model_validate(task_dict)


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

    # Convert tags list to string for database storage
    if "tags" in update_data:
        if update_data["tags"] is not None:
            update_data["tags"] = tags_to_string(update_data["tags"])
        else:
            update_data["tags"] = None

    # Apply updates to task
    for key, value in update_data.items():
        setattr(task, key, value)

    # Update timestamp
    task.updated_at = datetime.now(timezone.utc)

    session.add(task)
    session.commit()
    session.refresh(task)

    # Convert task to dict, then convert tags string to list for response
    task_dict = {
        "id": task.id,
        "user_id": task.user_id,
        "title": task.title,
        "description": task.description,
        "due_date": task.due_date,
        "priority": task.priority,
        "tags": string_to_tags(task.tags),
        "recursion_pattern": task.recursion_pattern,
        "completed": task.completed,
        "created_at": task.created_at,
        "updated_at": task.updated_at
    }

    return TaskResponse.model_validate(task_dict)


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

    # Convert task to dict with tags as list for response
    task_dict = {
        "id": task.id,
        "user_id": task.user_id,
        "title": task.title,
        "description": task.description,
        "due_date": task.due_date,
        "priority": task.priority,
        "tags": string_to_tags(task.tags),
        "recursion_pattern": task.recursion_pattern,
        "completed": task.completed,
        "created_at": task.created_at,
        "updated_at": task.updated_at
    }

    return TaskResponse.model_validate(task_dict)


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