from fastapi import APIRouter, Depends, HTTPException, status
from typing import Dict, Any
from ..models.user_new import UserPublic
from ..security.middleware import get_current_user

router = APIRouter(prefix="/users", tags=["Users"])

@router.get("/me", response_model=UserPublic)
def get_current_user_profile(current_user: UserPublic = Depends(get_current_user)) -> UserPublic:
    """Get the current authenticated user's profile information."""
    return current_user

@router.get("/{user_id}", response_model=UserPublic)
def get_user_profile(
    user_id: int,
    current_user: UserPublic = Depends(get_current_user)
) -> UserPublic:
    """Get a user's profile information. Currently only allows viewing own profile."""
    # For security, only allow users to view their own profile
    # In a full implementation, you might have different permission levels
    if current_user.id != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to view this profile"
        )
    # In a real implementation, you would fetch the user from the database
    # For now, we return the current user since we've verified it's their own profile
    return current_user

@router.put("/me", response_model=UserPublic)
def update_current_user_profile(
    user_update: Dict[str, Any],  # In a real implementation, this would be a proper update model
    current_user: UserPublic = Depends(get_current_user)
) -> UserPublic:
    """Update the current authenticated user's profile information."""
    # This is a simplified implementation
    # In a real implementation, you would have a proper update model and service
    # For now, we just return the current user unchanged
    return current_user