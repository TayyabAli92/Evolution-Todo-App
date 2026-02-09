from typing import List, Optional
from sqlmodel import select, update, delete
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.exc import IntegrityError
from uuid import UUID
from ..models.category import Category, CategoryCreate, CategoryUpdate
from ..api.errors import ValidationError, NotFoundError, ConflictError
import logging


logger = logging.getLogger(__name__)


class CategoryService:
    @staticmethod
    async def create_category(db: AsyncSession, category_data: CategoryCreate, user_id: str) -> Category:
        """
        Create a new category for a specific user
        """
        try:
            category = Category(**category_data.dict())
            category.user_id = user_id

            db.add(category)
            await db.commit()
            await db.refresh(category)

            logger.info(f"Category created with ID: {category.id} for user: {user_id}")
            return category
        except IntegrityError as e:
            logger.error(f"Integrity error creating category: {e}")
            raise ConflictError("Category could not be created due to conflict")
        except Exception as e:
            logger.error(f"Unexpected error creating category: {e}")
            raise

    @staticmethod
    async def get_categories_by_user(db: AsyncSession, user_id: str, skip: int = 0, limit: int = 100) -> List[Category]:
        """
        Get all categories for a specific user with pagination
        """
        try:
            statement = select(Category).where(Category.user_id == user_id).offset(skip).limit(limit)
            result = await db.exec(statement)
            categories = result.all()

            logger.debug(f"Fetched {len(categories)} categories for user: {user_id}")
            return categories
        except Exception as e:
            logger.error(f"Error fetching categories for user {user_id}: {e}")
            raise

    @staticmethod
    async def get_category_by_id_and_user(db: AsyncSession, category_id: UUID, user_id: str) -> Optional[Category]:
        """
        Get a specific category by ID for a specific user (enforces user isolation)
        """
        try:
            statement = select(Category).where(Category.id == category_id, Category.user_id == user_id)
            result = await db.exec(statement)
            category = result.first()

            if not category:
                logger.info(f"Category {category_id} not found for user: {user_id}")
                return None

            logger.debug(f"Fetched category {category_id} for user: {user_id}")
            return category
        except Exception as e:
            logger.error(f"Error fetching category {category_id} for user {user_id}: {e}")
            raise

    @staticmethod
    async def update_category_by_id_and_user(db: AsyncSession, category_id: UUID, user_id: str, category_update: CategoryUpdate) -> Optional[Category]:
        """
        Update a specific category by ID for a specific user
        """
        try:
            # First, get the existing category to ensure it exists and belongs to the user
            existing_category = await CategoryService.get_category_by_id_and_user(db, category_id, user_id)
            if not existing_category:
                logger.warning(f"Cannot update category {category_id}, not found for user: {user_id}")
                return None

            # Prepare update data
            update_data = category_update.dict(exclude_unset=True)
            if 'updated_at' not in update_data:
                from datetime import datetime
                update_data['updated_at'] = datetime.utcnow()

            # Perform the update
            statement = (
                update(Category)
                .where(Category.id == category_id, Category.user_id == user_id)
                .values(**update_data)
            )
            await db.exec(statement)
            await db.commit()

            # Refresh and return the updated category
            await db.refresh(existing_category)

            logger.info(f"Category {category_id} updated for user: {user_id}")
            return existing_category
        except IntegrityError as e:
            logger.error(f"Integrity error updating category {category_id}: {e}")
            raise ConflictError("Category could not be updated due to conflict")
        except Exception as e:
            logger.error(f"Unexpected error updating category {category_id}: {e}")
            raise

    @staticmethod
    async def delete_category_by_id_and_user(db: AsyncSession, category_id: UUID, user_id: str) -> bool:
        """
        Delete a specific category by ID for a specific user
        """
        try:
            statement = delete(Category).where(Category.id == category_id, Category.user_id == user_id)
            result = await db.exec(statement)
            deleted_count = result.rowcount

            await db.commit()

            if deleted_count > 0:
                logger.info(f"Category {category_id} deleted for user: {user_id}")
                return True
            else:
                logger.info(f"Category {category_id} not found for deletion for user: {user_id}")
                return False
        except Exception as e:
            logger.error(f"Error deleting category {category_id} for user {user_id}: {e}")
            raise