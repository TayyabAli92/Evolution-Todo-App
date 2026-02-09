from fastapi import APIRouter, Depends, status
from uuid import UUID
from sqlmodel.ext.asyncio.session import AsyncSession
from ..db.session import get_db
from ..security.auth import get_current_user
from ..security.current_user import get_user_id_from_request
from ..services.tasks import TaskService
from ..models.task import Task, TaskRead
from ..api.errors import ValidationError, NotFoundError
from fastapi import Request


router = APIRouter()


@router.patch("/{user_id}/tasks/{id}/complete", response_model=TaskRead)
async def mark_task_complete(
    user_id: str,
    id: UUID,
    request: Request,
    db: AsyncSession = Depends(get_db),
    current_user: dict = Depends(get_current_user)
):
    """
    Mark a specific task as complete for a specific user
    """
    # Verify that the user_id in the path matches the authenticated user
    authenticated_user_id = get_user_id_from_request(request)
    if authenticated_user_id != user_id:
        raise ValidationError("Path user_id does not match authenticated user")

    task = await TaskService.mark_task_complete(db, id, user_id, is_complete=True)
    if not task:
        raise NotFoundError(f"Task with id {id} not found")

    return task