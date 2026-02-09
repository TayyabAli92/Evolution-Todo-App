from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime
from uuid import UUID, uuid4


class SessionBase(SQLModel):
    user_id: UUID
    token: str = Field(unique=True, nullable=False, max_length=500)
    expires_at: datetime


class Session(SessionBase, table=True):
    """Session model with all required fields and validation"""
    id: Optional[UUID] = Field(default_factory=uuid4, primary_key=True)
    created_at: datetime = Field(default_factory=datetime.utcnow, nullable=False)
    last_accessed_at: datetime = Field(default_factory=datetime.utcnow, nullable=False)


class SessionCreate(SessionBase):
    pass


class SessionUpdate(SQLModel):
    expires_at: Optional[datetime] = None
    last_accessed_at: Optional[datetime] = Field(default_factory=datetime.utcnow)


class SessionPublic(SessionBase):
    id: UUID
    created_at: datetime
    last_accessed_at: datetime