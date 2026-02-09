from fastapi import APIRouter, Depends, status
from typing import Optional
from uuid import UUID
from sqlmodel.ext.asyncio.session import AsyncSession
from ..db.session import get_db
from ..security.auth import get_current_user
from ..security.current_user import get_user_id_from_request
from ..services.tasks import TaskService
from ..models.task import Task, TaskRead, TaskUpdate
from ..api.errors import ValidationError, NotFoundError
from fastapi import Request


router = APIRouter()


@router.get("/{user_id}/tasks/{id}", response_model=TaskRead)
async def get_task(
    user_id: str,
    id: UUID,
    request: Request,
    db: AsyncSession = Depends(get_db),
    current_user: dict = Depends(get_current_user)
):
    """
    Get a specific task by ID for a specific user
    """
    # Verify that the user_id in the path matches the authenticated user
    authenticated_user_id = get_user_id_from_request(request)
    if authenticated_user_id != user_id:
        raise ValidationError("Path user_id does not match authenticated user")

    task = await TaskService.get_task_by_id_and_user(db, id, user_id)
    if not task:
        raise NotFoundError(f"Task with id {id} not found")

    return task


@router.put("/{user_id}/tasks/{id}", response_model=TaskRead)
async def update_task(
    user_id: str,
    id: UUID,
    task_update: TaskUpdate,
    request: Request,
    db: AsyncSession = Depends(get_db),
    current_user: dict = Depends(get_current_user)
):
    """
    Update a specific task by ID for a specific user
    """
    # Verify that the user_id in the path matches the authenticated user
    authenticated_user_id = get_user_id_from_request(request)
    if authenticated_user_id != user_id:
        raise ValidationError("Path user_id does not match authenticated user")

    task = await TaskService.update_task_by_id_and_user(db, id, user_id, task_update)
    if not task:
        raise NotFoundError(f"Task with id {id} not found")

    return task


@router.delete("/{user_id}/tasks/{id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_task(
    user_id: str,
    id: UUID,
    request: Request,
    db: AsyncSession = Depends(get_db),
    current_user: dict = Depends(get_current_user)
):
    """
    Delete a specific task by ID for a specific user
    """
    # Verify that the user_id in the path matches the authenticated user
    authenticated_user_id = get_user_id_from_request(request)
    if authenticated_user_id != user_id:
        raise ValidationError("Path user_id does not match authenticated user")

    success = await TaskService.delete_task_by_id_and_user(db, id, user_id)
    if not success:
        raise NotFoundError(f"Task with id {id} not found")

    # Return 204 No Content on successful deletion