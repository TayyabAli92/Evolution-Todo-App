from sqlmodel import SQLModel, Field, Relationship
from typing import TYPE_CHECKING, Optional, List
from datetime import datetime
import enum

if TYPE_CHECKING:
    from .todo import Todo
    from .category import Category

class UserRole(str, enum.Enum):
    admin = "admin"
    user = "user"

class UserBase(SQLModel):
    username: str = Field(unique=True, nullable=False, max_length=100)
    email: str = Field(unique=True, nullable=False, max_length=255)

class User(UserBase, table=True):
    """User model with integer ID as specified in the requirements"""
    id: Optional[int] = Field(default=None, primary_key=True)
    password_hash: str = Field(nullable=False, max_length=255)
    first_name: Optional[str] = Field(default=None, max_length=50)
    last_name: Optional[str] = Field(default=None, max_length=50)
    is_active: bool = Field(default=True)
    created_at: datetime = Field(default_factory=datetime.utcnow, nullable=False)
    updated_at: datetime = Field(default_factory=datetime.utcnow, nullable=False)
    role: UserRole = Field(default=UserRole.user)

    # Relationships
    todos: List["Todo"] = Relationship(back_populates="user")
    todo_items: List["TodoItem"] = Relationship(back_populates="user")
    categories: List["Category"] = Relationship(back_populates="user")

class UserCreate(UserBase):
    password: str = Field(min_length=8, max_length=128)
    confirmPassword: str = Field(min_length=8, max_length=128)
    first_name: Optional[str] = Field(default=None, max_length=50)
    last_name: Optional[str] = Field(default=None, max_length=50)

class UserUpdate(SQLModel):
    username: Optional[str] = Field(default=None, max_length=100)
    email: Optional[str] = Field(default=None, max_length=255)
    password: Optional[str] = Field(default=None, min_length=8, max_length=128)

class UserPublic(UserBase):
    id: int
    first_name: Optional[str]
    last_name: Optional[str]
    is_active: bool
    created_at: datetime
    updated_at: datetime