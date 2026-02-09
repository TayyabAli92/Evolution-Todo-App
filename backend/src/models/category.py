from sqlmodel import SQLModel, Field, Relationship
from typing import TYPE_CHECKING, Optional, List
from datetime import datetime
from uuid import UUID, uuid4

if TYPE_CHECKING:
    from .user import User
    from .todo import Todo


class CategoryBase(SQLModel):
    name: str = Field(min_length=1, max_length=100)
    color: Optional[str] = Field(default=None, max_length=7)  # Hex color code


class Category(CategoryBase, table=True):
    """Category model with user relationship"""
    id: Optional[UUID] = Field(default_factory=uuid4, primary_key=True)

    # Foreign key relationship
    user_id: UUID = Field(foreign_key="user.id")

    # Timestamps
    created_at: datetime = Field(default_factory=datetime.utcnow, nullable=False)
    updated_at: datetime = Field(default_factory=datetime.utcnow, nullable=False)

    # Relationships
    user: "User" = Relationship(back_populates="categories")
    todos: List["Todo"] = Relationship(back_populates="category")

    # Update updated_at timestamp before each update
    def __setattr__(self, name, value):
        if name == 'updated_at':
            super().__setattr__('updated_at', datetime.utcnow())
        super().__setattr__(name, value)


class CategoryCreate(CategoryBase):
    pass


class CategoryUpdate(SQLModel):
    name: Optional[str] = Field(default=None, min_length=1, max_length=100)
    color: Optional[str] = Field(default=None, max_length=7)


class CategoryPublic(CategoryBase):
    id: UUID
    user_id: UUID
    created_at: datetime
    updated_at: datetime