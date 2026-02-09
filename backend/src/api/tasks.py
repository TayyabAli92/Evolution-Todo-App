from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select
from typing import List
from ..db.database import get_session
from ..models.task_new import Task as NewTask, TaskCreate, TaskUpdate, TaskPublic
from ..services.user_service import UserService
from ..security.middleware import get_current_user
from ..models.user import UserPublic as UserPublicNew
import logging

# Setup detailed logging
logger = logging.getLogger(__name__)

router = APIRouter(prefix="/tasks", tags=["Tasks"])

@router.get("/", response_model=List[TaskPublic])
def get_tasks(
    current_user: UserPublicNew = Depends(get_current_user),
    session: Session = Depends(get_session)
) -> List[TaskPublic]:
    """Get all tasks for the current user."""
    statement = select(NewTask).where(NewTask.owner_id == current_user.id)
    tasks = session.exec(statement).all()
    return tasks

@router.post("/", response_model=TaskPublic)
def create_task(
    task_create: TaskCreate,
    current_user: UserPublicNew = Depends(get_current_user),
    session: Session = Depends(get_session)
) -> TaskPublic:
    """Create a new task for the current user."""
    task = NewTask(
        **task_create.model_dump(),
        owner_id=current_user.id  # Associate task with current user
    )
    session.add(task)
    session.commit()
    session.refresh(task)
    return task

@router.get("/{task_id}", response_model=TaskPublic)
def get_task(
    task_id: int,
    current_user: UserPublicNew = Depends(get_current_user),
    session: Session = Depends(get_session)
) -> TaskPublic:
    """Get a specific task by ID."""
    statement = select(NewTask).where(NewTask.id == task_id, NewTask.owner_id == current_user.id)
    task = session.exec(statement).first()

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    return task

@router.put("/{task_id}", response_model=TaskPublic)
def update_task(
    task_id: int,
    task_update: TaskUpdate,
    current_user: UserPublicNew = Depends(get_current_user),
    session: Session = Depends(get_session)
) -> TaskPublic:
    """Update a specific task."""
    statement = select(NewTask).where(NewTask.id == task_id, NewTask.owner_id == current_user.id)
    task = session.exec(statement).first()

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    # Update task with new values
    for field, value in task_update.model_dump(exclude_unset=True).items():
        setattr(task, field, value)

    session.add(task)
    session.commit()
    session.refresh(task)
    return task

@router.delete("/{task_id}")
def delete_task(
    task_id: int,
    current_user: UserPublicNew = Depends(get_current_user),
    session: Session = Depends(get_session)
) -> dict:
    """Delete a specific task."""
    statement = select(NewTask).where(NewTask.id == task_id, NewTask.owner_id == current_user.id)
    task = session.exec(statement).first()

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    session.delete(task)
    session.commit()
    return {"message": "Task deleted successfully"}