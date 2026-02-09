from sqlmodel import Session, select
from typing import Optional, List
from uuid import UUID
from ..models.category import Category, CategoryCreate, CategoryUpdate, CategoryPublic
from datetime import datetime


class CategoryService:
    @staticmethod
    def create_category(session: Session, category_create: CategoryCreate, user_id: UUID) -> CategoryPublic:
        """Create a new category for a user."""
        # Create the category with the user_id
        category = Category(
            **category_create.model_dump(),
            user_id=user_id
        )

        session.add(category)
        session.commit()
        session.refresh(category)

        # Return public category data
        return CategoryPublic(
            id=category.id,
            name=category.name,
            color=category.color,
            user_id=category.user_id,
            created_at=category.created_at,
            updated_at=category.updated_at
        )

    @staticmethod
    def get_category_by_id(session: Session, category_id: UUID, user_id: UUID) -> Optional[CategoryPublic]:
        """Get a specific category by ID for a specific user (ensures data isolation)."""
        statement = select(Category).where(Category.id == category_id, Category.user_id == user_id)
        category = session.exec(statement).first()

        if not category:
            return None

        # Return public category data
        return CategoryPublic(
            id=category.id,
            name=category.name,
            color=category.color,
            user_id=category.user_id,
            created_at=category.created_at,
            updated_at=category.updated_at
        )

    @staticmethod
    def get_categories_by_user(
        session: Session,
        user_id: UUID
    ) -> List[CategoryPublic]:
        """Get all categories for a specific user."""
        statement = select(Category).where(Category.user_id == user_id)
        categories = session.exec(statement).all()

        # Convert to public format
        return [
            CategoryPublic(
                id=category.id,
                name=category.name,
                color=category.color,
                user_id=category.user_id,
                created_at=category.created_at,
                updated_at=category.updated_at
            )
            for category in categories
        ]

    @staticmethod
    def update_category(session: Session, category_id: UUID, category_update: CategoryUpdate, user_id: UUID) -> Optional[CategoryPublic]:
        """Update a category for a specific user."""
        statement = select(Category).where(Category.id == category_id, Category.user_id == user_id)
        category = session.exec(statement).first()

        if not category:
            return None

        # Update fields if provided
        update_data = category_update.model_dump(exclude_unset=True)
        for field, value in update_data.items():
            if value is not None:  # Only update if value is provided
                setattr(category, field, value)

        category.updated_at = datetime.utcnow()

        session.add(category)
        session.commit()
        session.refresh(category)

        # Return public category data
        return CategoryPublic(
            id=category.id,
            name=category.name,
            color=category.color,
            user_id=category.user_id,
            created_at=category.created_at,
            updated_at=category.updated_at
        )

    @staticmethod
    def delete_category(session: Session, category_id: UUID, user_id: UUID) -> bool:
        """Delete a category for a specific user."""
        statement = select(Category).where(Category.id == category_id, Category.user_id == user_id)
        category = session.exec(statement).first()

        if not category:
            return False

        session.delete(category)
        session.commit()
        return True

    @staticmethod
    def get_categories_count(session: Session, user_id: UUID) -> int:
        """Get the count of categories for a specific user."""
        from sqlalchemy import func
        statement = select(func.count(Category.id)).where(Category.user_id == user_id)
        count = session.exec(statement).one()
        return count