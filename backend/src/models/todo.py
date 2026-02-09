from sqlmodel import SQLModel, Field, Relationship
from typing import TYPE_CHECKING, Optional
from datetime import datetime
from uuid import UUID, uuid4
import enum

if TYPE_CHECKING:
    from .user import User
    from .category import Category


class TodoStatus(str, enum.Enum):
    PENDING = "pending"
    IN_PROGRESS = "in_progress"
    COMPLETED = "completed"


class TodoPriority(str, enum.Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"


class TodoBase(SQLModel):
    title: str = Field(min_length=1, max_length=200)
    description: Optional[str] = Field(default=None, max_length=1000)
    status: TodoStatus = Field(default=TodoStatus.PENDING)
    priority: TodoPriority = Field(default=TodoPriority.MEDIUM)
    due_date: Optional[datetime] = Field(default=None)
    completed_at: Optional[datetime] = Field(default=None)


class Todo(TodoBase, table=True):
    """Todo model with all required fields and validation"""
    id: Optional[UUID] = Field(default_factory=uuid4, primary_key=True)

    # Foreign key relationships
    user_id: int = Field(foreign_key="user.id")
    category_id: Optional[UUID] = Field(default=None, foreign_key="category.id")

    # Timestamps
    created_at: datetime = Field(default_factory=datetime.utcnow, nullable=False)
    updated_at: datetime = Field(default_factory=datetime.utcnow, nullable=False)

    # Relationships
    user: "User" = Relationship(back_populates="todos")
    category: Optional["Category"] = Relationship(back_populates="todos")

    # Update updated_at timestamp before each update
    def __setattr__(self, name, value):
        if name == 'updated_at':
            super().__setattr__('updated_at', datetime.utcnow())
        elif name == 'status' and value == TodoStatus.COMPLETED and self.completed_at is None:
            super().__setattr__('completed_at', datetime.utcnow())
        elif name == 'status' and value != TodoStatus.COMPLETED:
            super().__setattr__('completed_at', None)
        super().__setattr__(name, value)


class TodoCreate(TodoBase):
    category_id: Optional[UUID] = None


class TodoUpdate(SQLModel):
    title: Optional[str] = Field(default=None, min_length=1, max_length=200)
    description: Optional[str] = Field(default=None, max_length=1000)
    status: Optional[TodoStatus] = None
    priority: Optional[TodoPriority] = None
    due_date: Optional[datetime] = None
    category_id: Optional[UUID] = None


class TodoPublic(TodoBase):
    id: UUID
    user_id: int
    category_id: Optional[UUID]
    created_at: datetime
    updated_at: datetime
    completed_at: Optional[datetime]