from fastapi import Request, HTTPException, status
from typing import Dict, Any
from .current_user import get_user_id_from_request


def verify_user_owns_resource(request: Request, resource_user_id: str):
    """
    Verify that the authenticated user owns the resource (enforces user_id path matching)
    """
    authenticated_user_id = get_user_id_from_request(request)

    if authenticated_user_id != resource_user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to access this resource"
        )


def authorize_user_for_task(request: Request, task_user_id: str):
    """
    Specific authorization for task access
    """
    verify_user_owns_resource(request, task_user_id)


def authorize_user_for_category(request: Request, category_user_id: str):
    """
    Specific authorization for category access
    """
    verify_user_owns_resource(request, category_user_id)