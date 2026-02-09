from typing import Dict, Any
from fastapi import Request, HTTPException, status
from .auth import get_current_user


async def get_current_user_context(request: Request) -> Dict[str, Any]:
    """
    Extract user context from request - derives user_id from token claims via auth dependency
    """
    # This will trigger the auth verification and populate request.state.user
    user = await get_current_user(request)
    return user


def get_user_id_from_request(request: Request) -> str:
    """
    Helper to get user_id from request state after auth
    """
    if not hasattr(request.state, 'user_id') or request.state.user_id is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User context not available",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return request.state.user_id