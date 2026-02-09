from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime
from uuid import uuid4

class TodoItemBase(SQLModel):
    title: str
    description: Optional[str] = None
    is_completed: bool = False
    priority: str = "medium"  # low, medium, high
    due_date: Optional[str] = None
    category_id: Optional[str] = None

class TodoItemCreate(TodoItemBase):
    pass

class TodoItem(TodoItemBase, table=True):
    id: Optional[str] = Field(default_factory=lambda: str(uuid4()), primary_key=True)
    user_id: str

class TodoItemUpdate(SQLModel):
    title: Optional[str] = None
    description: Optional[str] = None
    is_completed: Optional[bool] = None
    priority: Optional[str] = None
    due_date: Optional[str] = None
    category_id: Optional[str] = None

class TodoItemUpdate(SQLModel):
    title: Optional[str] = None
    description: Optional[str] = None
    is_completed: Optional[bool] = None
    priority: Optional[str] = None
    due_date: Optional[str] = None
    category_id: Optional[str] = None