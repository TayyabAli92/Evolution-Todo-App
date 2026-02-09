from sqlmodel import SQLModel, Field
from typing import Optional
import datetime
from pydantic import BaseModel, EmailStr

class UserBase(SQLModel):
    email: EmailStr = Field(unique=True, index=True)
    first_name: Optional[str] = None
    last_name: Optional[str] = None

from uuid import UUID, uuid4

class User(UserBase, table=True):
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    hashed_password: str
    is_active: bool = True
    created_at: datetime.datetime = Field(default_factory=datetime.datetime.utcnow)
    updated_at: datetime.datetime = Field(default_factory=datetime.datetime.utcnow)

class UserCreate(UserBase):
    password: str

class UserRead(UserBase):
    id: UUID
    is_active: bool
    created_at: datetime.datetime

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None