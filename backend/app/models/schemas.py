from pydantic import BaseModel, EmailStr, Field, field_validator
from typing import Optional, List
from datetime import datetime
from app.models.models import PriorityEnum


# Authentication Schemas
class UserSignup(BaseModel):
    username: str = Field(min_length=3, max_length=50)
    email: EmailStr
    password: str = Field(min_length=6)


class UserLogin(BaseModel):
    email: str
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class UserResponse(BaseModel):
    id: int
    username: str
    email: str


class LoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse


# Task Schemas
class TaskCreate(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    description: Optional[str] = Field(default=None, max_length=1000)
    due_date: Optional[datetime] = None
    priority: Optional[str] = "Medium"
    tags: Optional[List[str]] = None
    recursion_pattern: Optional[str] = Field(default=None, max_length=100)
    completed: Optional[bool] = False

    @field_validator('priority')
    @classmethod
    def validate_priority(cls, v):
        """Normalize and validate priority"""
        if v is None:
            return PriorityEnum.MEDIUM
        if isinstance(v, PriorityEnum):
            return v
        if isinstance(v, str):
            # Capitalize first letter to match enum values
            normalized = v.capitalize()
            try:
                return PriorityEnum(normalized)
            except ValueError:
                raise ValueError(f"Priority must be one of: High, Medium, Low (case-insensitive)")
        return PriorityEnum.MEDIUM


class TaskUpdate(BaseModel):
    title: Optional[str] = Field(default=None, min_length=1, max_length=200)
    description: Optional[str] = Field(default=None, max_length=1000)
    due_date: Optional[datetime] = None
    priority: Optional[str] = None
    tags: Optional[List[str]] = None
    recursion_pattern: Optional[str] = Field(default=None, max_length=100)
    completed: Optional[bool] = None

    @field_validator('priority')
    @classmethod
    def validate_priority(cls, v):
        """Normalize and validate priority"""
        if v is None:
            return None
        if isinstance(v, PriorityEnum):
            return v
        if isinstance(v, str):
            # Capitalize first letter to match enum values
            normalized = v.capitalize()
            try:
                return PriorityEnum(normalized)
            except ValueError:
                raise ValueError(f"Priority must be one of: High, Medium, Low (case-insensitive)")
        return v


class TaskResponse(BaseModel):
    id: int
    user_id: int
    title: str
    description: Optional[str]
    due_date: Optional[datetime]
    priority: PriorityEnum
    tags: Optional[List[str]]
    recursion_pattern: Optional[str]
    completed: bool
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class MessageResponse(BaseModel):
    message: str