from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime
from uuid import uuid4

class CategoryBase(SQLModel):
    name: str
    description: Optional[str] = None
    user_id: str

class Category(CategoryBase, table=True):
    id: Optional[str] = Field(default_factory=lambda: str(uuid4()), primary_key=True)

class CategoryCreate(CategoryBase):
    pass

class CategoryUpdate(SQLModel):
    name: Optional[str] = None
    description: Optional[str] = None