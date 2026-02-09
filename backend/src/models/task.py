from sqlmodel import SQLModel, Field, Column, DateTime
from typing import Optional
from datetime import datetime
import uuid


class TaskBase(SQLModel):
    title: str = Field(min_length=1, max_length=255)
    description: Optional[str] = Field(default=None, max_length=1000)
    is_complete: bool = False
    priority: Optional[str] = Field(default=None, max_length=20)  # low, medium, high
    category_id: Optional[uuid.UUID] = None
    due_at: Optional[datetime] = Field(sa_column=Column(DateTime))
    recurrence_rule: Optional[str] = Field(default=None, max_length=100)


class Task(TaskBase, table=True):
    __tablename__ = "tasks_uuid"  # Unique table name to avoid conflict

    id: Optional[uuid.UUID] = Field(default_factory=uuid.uuid4, primary_key=True)
    user_id: str = Field(index=True)  # User ID from JWT
    created_at: datetime = Field(default_factory=datetime.utcnow, sa_column=Column(DateTime))
    updated_at: datetime = Field(default_factory=datetime.utcnow, sa_column=Column(DateTime))


class TaskCreate(TaskBase):
    pass


class TaskRead(TaskBase):
    id: uuid.UUID
    user_id: str
    created_at: datetime
    updated_at: datetime


class TaskUpdate(SQLModel):
    title: Optional[str] = Field(default=None, min_length=1, max_length=255)
    description: Optional[str] = Field(default=None, max_length=1000)
    is_complete: Optional[bool] = None
    priority: Optional[str] = Field(default=None, max_length=20)
    category_id: Optional[uuid.UUID] = None
    due_at: Optional[datetime] = Field(default=None, sa_column=Column(DateTime))
    recurrence_rule: Optional[str] = Field(default=None, max_length=100)