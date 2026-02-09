from sqlmodel import Session, select
from typing import List, Optional
from uuid import UUID
from ..models.todo_item import TodoItem, TodoItemCreate, TodoItemUpdate, TodoItemPublic
from ..models.user import User
from fastapi import HTTPException, status
from datetime import datetime
from .context_service import context_service
import asyncio


class TodoService:
    """
    Service class for handling TodoItem-related operations
    """

    def __init__(self):
        self.context_service = context_service

    async def create_todo_item(self, session: Session, todo_item_create: TodoItemCreate, user_id: UUID) -> TodoItemPublic:
        """
        Create a new todo item for a user

        Args:
            session: Database session
            todo_item_create: TodoItem creation data
            user_id: ID of the user creating the todo item

        Returns:
            Created TodoItemPublic object
        """
        # Create the todo item object
        todo_item = TodoItem(
            **todo_item_create.model_dump(),
            user_id=user_id
        )

        # Add to session and commit
        session.add(todo_item)
        session.commit()
        session.refresh(todo_item)

        # Coordinate state with Context7 MCP
        state_key = f"todo:{todo_item.id}"
        state_value = {
            "action": "create",
            "todo_item": self._to_dict(todo_item),
            "user_id": str(user_id),
            "timestamp": todo_item.created_at.isoformat()
        }

        await self.context_service.put_state(state_key, state_value)

        # Return public representation
        return self._to_public_model(todo_item)

    async def get_todo_item_by_id(self, session: Session, todo_item_id: UUID, user_id: UUID) -> Optional[TodoItem]:
        """
        Get a specific todo item by ID for a specific user

        Args:
            session: Database session
            todo_item_id: ID of the todo item
            user_id: ID of the user who owns the todo item

        Returns:
            TodoItem object if found and owned by user, None otherwise
        """
        # Find todo item by ID and user ID
        statement = select(TodoItem).where(
            TodoItem.id == todo_item_id,
            TodoItem.user_id == user_id
        )
        todo_item = session.exec(statement).first()

        # Coordinate state with Context7 MCP if item is found
        if todo_item:
            state_key = f"todo:{todo_item.id}"
            state_value = {
                "action": "read",
                "todo_item": self._to_dict(todo_item),
                "user_id": str(user_id),
                "timestamp": datetime.utcnow().isoformat()
            }

            await self.context_service.put_state(state_key, state_value)

        return todo_item

    async def get_todo_items_by_user(self, session: Session, user_id: UUID,
                               skip: int = 0, limit: int = 100) -> List[TodoItem]:
        """
        Get all todo items for a specific user

        Args:
            session: Database session
            user_id: ID of the user whose todo items to retrieve
            skip: Number of records to skip (for pagination)
            limit: Maximum number of records to return (for pagination)

        Returns:
            List of TodoItem objects
        """
        # Find all todo items for the user
        statement = select(TodoItem).where(TodoItem.user_id == user_id).offset(skip).limit(limit)
        todo_items = session.exec(statement).all()

        # Coordinate state with Context7 MCP
        for todo_item in todo_items:
            state_key = f"todo:{todo_item.id}"
            state_value = {
                "action": "read",
                "todo_item": self._to_dict(todo_item),
                "user_id": str(user_id),
                "timestamp": datetime.utcnow().isoformat()
            }

            await self.context_service.put_state(state_key, state_value)

        return todo_items

    async def update_todo_item(self, session: Session, todo_item_id: UUID,
                         todo_item_update: TodoItemUpdate, user_id: UUID) -> Optional[TodoItemPublic]:
        """
        Update an existing todo item for a specific user

        Args:
            session: Database session
            todo_item_id: ID of the todo item to update
            todo_item_update: TodoItem update data
            user_id: ID of the user who owns the todo item

        Returns:
            Updated TodoItemPublic object if successful, None if not found
        """
        # Find the existing todo item
        todo_item = self.get_todo_item_by_id(session, todo_item_id, user_id)

        if not todo_item:
            return None

        # Update the todo item with provided data
        update_data = todo_item_update.model_dump(exclude_unset=True)
        for field, value in update_data.items():
            setattr(todo_item, field, value)

        # Update the timestamp
        todo_item.updated_at = datetime.utcnow()

        # Commit changes
        session.add(todo_item)
        session.commit()
        session.refresh(todo_item)

        # Coordinate state with Context7 MCP
        state_key = f"todo:{todo_item.id}"
        state_value = {
            "action": "update",
            "todo_item": self._to_dict(todo_item),
            "user_id": str(user_id),
            "timestamp": todo_item.updated_at.isoformat()
        }

        await self.context_service.update_state(state_key, state_value)

        # Return public representation
        return self._to_public_model(todo_item)

    async def delete_todo_item(self, session: Session, todo_item_id: UUID, user_id: UUID) -> bool:
        """
        Delete a specific todo item for a specific user

        Args:
            session: Database session
            todo_item_id: ID of the todo item to delete
            user_id: ID of the user who owns the todo item

        Returns:
            True if deletion was successful, False if item not found
        """
        # Find the existing todo item
        todo_item = self.get_todo_item_by_id(session, todo_item_id, user_id)

        if not todo_item:
            return False

        # Delete the todo item
        session.delete(todo_item)
        session.commit()

        # Coordinate state with Context7 MCP
        state_key = f"todo:{todo_item.id}"
        state_value = {
            "action": "delete",
            "todo_item_id": str(todo_item.id),
            "user_id": str(user_id),
            "timestamp": datetime.utcnow().isoformat()
        }

        await self.context_service.delete_state(state_key)

        return True

    async def mark_todo_item_complete(self, session: Session, todo_item_id: UUID,
                                user_id: UUID, is_completed: bool = True) -> Optional[TodoItemPublic]:
        """
        Mark a todo item as complete or incomplete

        Args:
            session: Database session
            todo_item_id: ID of the todo item to update
            user_id: ID of the user who owns the todo item
            is_completed: Whether the todo item is completed (default True)

        Returns:
            Updated TodoItemPublic object if successful, None if not found
        """
        # Find the existing todo item
        todo_item = self.get_todo_item_by_id(session, todo_item_id, user_id)

        if not todo_item:
            return None

        # Update completion status
        todo_item.is_completed = is_completed
        todo_item.updated_at = datetime.utcnow()

        # Commit changes
        session.add(todo_item)
        session.commit()
        session.refresh(todo_item)

        # Coordinate state with Context7 MCP
        state_key = f"todo:{todo_item.id}"
        state_value = {
            "action": "update",
            "todo_item": self._to_dict(todo_item),
            "user_id": str(user_id),
            "timestamp": todo_item.updated_at.isoformat()
        }

        await self.context_service.update_state(state_key, state_value)

        # Return public representation
        return self._to_public_model(todo_item)

    def _to_dict(self, todo_item: TodoItem) -> dict:
        """
        Convert a TodoItem model to a dictionary

        Args:
            todo_item: TodoItem model instance

        Returns:
            Dictionary representation of the TodoItem
        """
        return {
            "id": str(todo_item.id),
            "title": todo_item.title,
            "description": todo_item.description,
            "is_completed": todo_item.is_completed,
            "priority": todo_item.priority.value if hasattr(todo_item.priority, 'value') else todo_item.priority,
            "due_date": todo_item.due_date.isoformat() if todo_item.due_date else None,
            "user_id": str(todo_item.user_id),
            "created_at": todo_item.created_at.isoformat(),
            "updated_at": todo_item.updated_at.isoformat()
        }

    def _to_public_model(self, todo_item: TodoItem) -> TodoItemPublic:
        """
        Convert a TodoItem model to a TodoItemPublic model

        Args:
            todo_item: TodoItem model instance

        Returns:
            TodoItemPublic model instance
        """
        return TodoItemPublic(
            id=todo_item.id,
            title=todo_item.title,
            description=todo_item.description,
            is_completed=todo_item.is_completed,
            priority=todo_item.priority,
            due_date=todo_item.due_date,
            user_id=todo_item.user_id,
            created_at=todo_item.created_at,
            updated_at=todo_item.updated_at
        )


# Global instance of the todo service
todo_service = TodoService()


# Convenience functions for synchronous use in FastAPI endpoints
def create_todo_item_sync(session: Session, todo_item_create: TodoItemCreate, user_id: UUID) -> TodoItemPublic:
    """Synchronous wrapper for create_todo_item"""
    import asyncio
    loop = asyncio.new_event_loop()
    asyncio.set_event_loop(loop)
    return loop.run_until_complete(todo_service.create_todo_item(session, todo_item_create, user_id))


def update_todo_item_sync(session: Session, todo_item_id: UUID, todo_item_update: TodoItemUpdate, user_id: UUID) -> Optional[TodoItemPublic]:
    """Synchronous wrapper for update_todo_item"""
    import asyncio
    loop = asyncio.new_event_loop()
    asyncio.set_event_loop(loop)
    return loop.run_until_complete(todo_service.update_todo_item(session, todo_item_id, todo_item_update, user_id))


def delete_todo_item_sync(session: Session, todo_item_id: UUID, user_id: UUID) -> bool:
    """Synchronous wrapper for delete_todo_item"""
    import asyncio
    loop = asyncio.new_event_loop()
    asyncio.set_event_loop(loop)
    return loop.run_until_complete(todo_service.delete_todo_item(session, todo_item_id, user_id))


def mark_todo_item_complete_sync(session: Session, todo_item_id: UUID, user_id: UUID, is_completed: bool = True) -> Optional[TodoItemPublic]:
    """Synchronous wrapper for mark_todo_item_complete"""
    import asyncio
    loop = asyncio.new_event_loop()
    asyncio.set_event_loop(loop)
    return loop.run_until_complete(todo_service.mark_todo_item_complete(session, todo_item_id, user_id, is_completed))