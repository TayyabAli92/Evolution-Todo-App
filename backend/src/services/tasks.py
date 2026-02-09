from typing import List, Optional
from sqlmodel import select, update, delete
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.exc import IntegrityError
from uuid import UUID
from ..models.task import Task, TaskCreate, TaskUpdate
from ..models.category import Category
from ..api.errors import ValidationError, NotFoundError, ConflictError
import logging


logger = logging.getLogger(__name__)


class TaskService:
    @staticmethod
    async def create_task(db: AsyncSession, task_data: TaskCreate, user_id: str) -> Task:
        """
        Create a new task for a specific user
        """
        try:
            task = Task(**task_data.dict())
            task.user_id = user_id

            db.add(task)
            await db.commit()
            await db.refresh(task)

            logger.info(f"Task created with ID: {task.id} for user: {user_id}")
            return task
        except IntegrityError as e:
            logger.error(f"Integrity error creating task: {e}")
            raise ConflictError("Task could not be created due to conflict")
        except Exception as e:
            logger.error(f"Unexpected error creating task: {e}")
            raise

    @staticmethod
    async def get_tasks_by_user(db: AsyncSession, user_id: str, skip: int = 0, limit: int = 100) -> List[Task]:
        """
        Get all tasks for a specific user with pagination
        """
        try:
            statement = select(Task).where(Task.user_id == user_id).offset(skip).limit(limit)
            result = await db.exec(statement)
            tasks = result.all()

            logger.debug(f"Fetched {len(tasks)} tasks for user: {user_id}")
            return tasks
        except Exception as e:
            logger.error(f"Error fetching tasks for user {user_id}: {e}")
            raise

    @staticmethod
    async def get_task_by_id_and_user(db: AsyncSession, task_id: UUID, user_id: str) -> Optional[Task]:
        """
        Get a specific task by ID for a specific user (enforces user isolation)
        """
        try:
            statement = select(Task).where(Task.id == task_id, Task.user_id == user_id)
            result = await db.exec(statement)
            task = result.first()

            if not task:
                logger.info(f"Task {task_id} not found for user: {user_id}")
                return None

            logger.debug(f"Fetched task {task_id} for user: {user_id}")
            return task
        except Exception as e:
            logger.error(f"Error fetching task {task_id} for user {user_id}: {e}")
            raise

    @staticmethod
    async def update_task_by_id_and_user(db: AsyncSession, task_id: UUID, user_id: str, task_update: TaskUpdate) -> Optional[Task]:
        """
        Update a specific task by ID for a specific user
        """
        try:
            # First, get the existing task to ensure it exists and belongs to the user
            existing_task = await TaskService.get_task_by_id_and_user(db, task_id, user_id)
            if not existing_task:
                logger.warning(f"Cannot update task {task_id}, not found for user: {user_id}")
                return None

            # Prepare update data
            update_data = task_update.dict(exclude_unset=True)
            if 'updated_at' not in update_data:
                from datetime import datetime
                update_data['updated_at'] = datetime.utcnow()

            # Perform the update
            statement = (
                update(Task)
                .where(Task.id == task_id, Task.user_id == user_id)
                .values(**update_data)
            )
            await db.exec(statement)
            await db.commit()

            # Refresh and return the updated task
            await db.refresh(existing_task)

            logger.info(f"Task {task_id} updated for user: {user_id}")
            return existing_task
        except IntegrityError as e:
            logger.error(f"Integrity error updating task {task_id}: {e}")
            raise ConflictError("Task could not be updated due to conflict")
        except Exception as e:
            logger.error(f"Unexpected error updating task {task_id}: {e}")
            raise

    @staticmethod
    async def delete_task_by_id_and_user(db: AsyncSession, task_id: UUID, user_id: str) -> bool:
        """
        Delete a specific task by ID for a specific user
        """
        try:
            statement = delete(Task).where(Task.id == task_id, Task.user_id == user_id)
            result = await db.exec(statement)
            deleted_count = result.rowcount

            await db.commit()

            if deleted_count > 0:
                logger.info(f"Task {task_id} deleted for user: {user_id}")
                return True
            else:
                logger.info(f"Task {task_id} not found for deletion for user: {user_id}")
                return False
        except Exception as e:
            logger.error(f"Error deleting task {task_id} for user {user_id}: {e}")
            raise

    @staticmethod
    async def mark_task_complete(db: AsyncSession, task_id: UUID, user_id: str, is_complete: bool = True) -> Optional[Task]:
        """
        Mark a task as complete/incomplete for a specific user
        """
        try:
            # First, get the existing task to ensure it exists and belongs to the user
            existing_task = await TaskService.get_task_by_id_and_user(db, task_id, user_id)
            if not existing_task:
                logger.warning(f"Cannot update task {task_id}, not found for user: {user_id}")
                return None

            # Update the task completion status
            statement = (
                update(Task)
                .where(Task.id == task_id, Task.user_id == user_id)
                .values(is_complete=is_complete, updated_at=existing_task.updated_at)
            )
            await db.exec(statement)
            await db.commit()

            # Refresh and return the updated task
            await db.refresh(existing_task)

            logger.info(f"Task {task_id} marked as {'complete' if is_complete else 'incomplete'} for user: {user_id}")
            return existing_task
        except Exception as e:
            logger.error(f"Error updating task completion status for {task_id}: {e}")
            raise