from sqlmodel import SQLModel, Field, Relationship
from typing import TYPE_CHECKING, Optional
from datetime import datetime
from uuid import UUID, uuid4
import enum


if TYPE_CHECKING:
    from .user import User


class PriorityEnum(str, enum.Enum):
    low = "low"
    medium = "medium"
    high = "high"


class TodoItemBase(SQLModel):
    title: str = Field(min_length=1, max_length=200)
    description: Optional[str] = Field(default=None, max_length=1000)
    is_completed: bool = Field(default=False)
    priority: PriorityEnum = Field(default=PriorityEnum.medium)
    due_date: Optional[datetime] = Field(default=None)


class TodoItem(TodoItemBase, table=True):
    """TodoItem model with all required fields and validation"""
    id: Optional[UUID] = Field(default_factory=uuid4, primary_key=True)

    # Foreign key relationship
    user_id: int = Field(foreign_key="user.id")

    # Timestamps
    created_at: datetime = Field(default_factory=datetime.utcnow, nullable=False)
    updated_at: datetime = Field(default_factory=datetime.utcnow, nullable=False)

    # Relationships
    user: "User" = Relationship(back_populates="todo_items")


class TodoItemCreate(TodoItemBase):
    pass


class TodoItemUpdate(SQLModel):
    title: Optional[str] = Field(default=None, min_length=1, max_length=200)
    description: Optional[str] = Field(default=None, max_length=1000)
    is_completed: Optional[bool] = None
    priority: Optional[PriorityEnum] = None
    due_date: Optional[datetime] = None


class TodoItemPublic(TodoItemBase):
    id: UUID
    user_id: int
    created_at: datetime
    updated_at: datetime