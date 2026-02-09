from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select
from typing import Optional, List
import os
from datetime import datetime
from uuid import UUID, uuid4

from db.session import get_session
from models.user import User
from models.category import Category, CategoryCreate, CategoryUpdate
from services.auth_service import get_user_by_email
from fastapi.security import OAuth2PasswordBearer
import jwt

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

@router.get("/", response_model=List[Category])
def get_categories(
    current_user: User = Depends(get_current_user_dependency),
    db: Session = Depends(get_session)
):
    """
    Get list of categories for the current user
    """
    statement = select(Category).where(Category.user_id == str(current_user.id))
    result = db.execute(statement)
    categories = result.scalars().all()
    return categories

@router.post("/", response_model=Category)
def create_category(
    category: CategoryCreate,
    current_user: User = Depends(get_current_user_dependency),
    db: Session = Depends(get_session)
):
    """
    Create a new category
    """
    category_item = Category(**category.dict(), id=str(uuid4()), user_id=str(current_user.id))

    db.add(category_item)
    db.commit()
    db.refresh(category_item)
    return category_item

@router.put("/{category_id}", response_model=Category)
def update_category(
    category_id: str,
    category_update: CategoryUpdate,
    current_user: User = Depends(get_current_user_dependency),
    db: Session = Depends(get_session)
):
    """
    Update a specific category
    """
    category = db.get(Category, category_id)
    if not category:
        raise HTTPException(status_code=404, detail="Category not found")

    # Verify that the category belongs to the current user
    if str(category.user_id) != str(current_user.id):
        raise HTTPException(status_code=403, detail="Not authorized to update this category")

    update_data = category_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(category, field, value)

    db.add(category)
    db.commit()
    db.refresh(category)
    return category

@router.delete("/{category_id}")
def delete_category(
    category_id: str,
    current_user: User = Depends(get_current_user_dependency),
    db: Session = Depends(get_session)
):
    """
    Delete a specific category
    """
    category = db.get(Category, category_id)
    if not category:
        raise HTTPException(status_code=404, detail="Category not found")

    # Verify that the category belongs to the current user
    if str(category.user_id) != str(current_user.id):
        raise HTTPException(status_code=403, detail="Not authorized to delete this category")

    db.delete(category)
    db.commit()
    return {"message": "Category deleted successfully"}