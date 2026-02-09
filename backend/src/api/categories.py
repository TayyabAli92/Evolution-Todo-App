from fastapi import APIRouter, Depends, HTTPException, status, Request
from sqlmodel import Session
from typing import List
from uuid import UUID
from ..db.database import get_session
from ..models.category import CategoryCreate, CategoryUpdate, CategoryPublic
from ..services.category_service import CategoryService
from ..security.middleware import get_current_user
from ..models.user import UserPublic
from ..security.permissions import (
    can_user_access_category,
    can_user_modify_category,
    can_user_delete_category
)

router = APIRouter(prefix="/categories", tags=["Categories"])

@router.get("/", response_model=List[CategoryPublic])
def get_categories(
    current_user: UserPublic = Depends(get_current_user),
    session: Session = Depends(get_session)
) -> List[CategoryPublic]:
    """Get all categories for the current user."""
    categories = CategoryService.get_categories_by_user(
        session=session,
        user_id=current_user.id
    )
    return categories

@router.post("/", response_model=CategoryPublic)
def create_category(
    category_create: CategoryCreate,
    current_user: UserPublic = Depends(get_current_user),
    session: Session = Depends(get_session)
) -> CategoryPublic:
    """Create a new category for the current user."""
    return CategoryService.create_category(
        session=session,
        category_create=category_create,
        user_id=current_user.id
    )

@router.get("/{category_id}", response_model=CategoryPublic)
def get_category(
    request: Request,
    category_id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    session: Session = Depends(get_session)
) -> CategoryPublic:
    """Get a specific category by ID for the current user."""
    # Check if the user has permission to access this category
    if not can_user_access_category(
        session=session,
        user_id=current_user.id,
        category_id=category_id,
        ip_address=request.client.host if request.client else None,
        user_agent=request.headers.get("user-agent")
    ):
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found"
        )

    category = CategoryService.get_category_by_id(
        session=session,
        category_id=category_id,
        user_id=current_user.id
    )

    if not category:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found"
        )

    return category

@router.put("/{category_id}", response_model=CategoryPublic)
def update_category(
    request: Request,
    category_id: UUID,
    category_update: CategoryUpdate,
    current_user: UserPublic = Depends(get_current_user),
    session: Session = Depends(get_session)
) -> CategoryPublic:
    """Update a specific category for the current user."""
    # Check if the user has permission to modify this category
    if not can_user_modify_category(
        session=session,
        user_id=current_user.id,
        category_id=category_id,
        ip_address=request.client.host if request.client else None,
        user_agent=request.headers.get("user-agent")
    ):
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found"
        )

    updated_category = CategoryService.update_category(
        session=session,
        category_id=category_id,
        category_update=category_update,
        user_id=current_user.id
    )

    if not updated_category:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found or not owned by user"
        )

    return updated_category

@router.delete("/{category_id}")
def delete_category(
    request: Request,
    category_id: UUID,
    current_user: UserPublic = Depends(get_current_user),
    session: Session = Depends(get_session)
) -> dict:
    """Delete a specific category for the current user."""
    # Check if the user has permission to delete this category
    if not can_user_delete_category(
        session=session,
        user_id=current_user.id,
        category_id=category_id,
        ip_address=request.client.host if request.client else None,
        user_agent=request.headers.get("user-agent")
    ):
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found"
        )

    success = CategoryService.delete_category(
        session=session,
        category_id=category_id,
        user_id=current_user.id
    )

    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found or not owned by user"
        )

    return {"message": "Category deleted successfully"}