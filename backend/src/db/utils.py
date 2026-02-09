from typing import Optional
from sqlmodel import Session, select
from ..models.user import User
from ..models.todo import Todo
from ..models.category import Category
from ..security.auth import get_password_hash
from uuid import UUID


def create_initial_user(session: Session, email: str, password: str, first_name: str, last_name: str) -> User:
    """
    Create an initial user for testing purposes
    """
    hashed_password = get_password_hash(password)
    user = User(
        email=email,
        password_hash=hashed_password,
        first_name=first_name,
        last_name=last_name,
        is_active=True
    )
    session.add(user)
    session.commit()
    session.refresh(user)
    return user


def get_user_by_email(session: Session, email: str) -> Optional[User]:
    """
    Get a user by email
    """
    statement = select(User).where(User.email == email)
    user = session.exec(statement).first()
    return user


def get_user_by_id(session: Session, user_id: int) -> Optional[User]:
    """
    Get a user by ID
    """
    statement = select(User).where(User.id == user_id)
    user = session.exec(statement).first()
    return user


def get_todo_by_id(session: Session, todo_id: UUID, user_id: int) -> Optional[Todo]:
    """
    Get a todo by ID for a specific user (ensures data isolation)
    """
    statement = select(Todo).where(Todo.id == todo_id, Todo.user_id == user_id)
    todo = session.exec(statement).first()
    return todo


def get_category_by_id(session: Session, category_id: UUID, user_id: int) -> Optional[Category]:
    """
    Get a category by ID for a specific user (ensures data isolation)
    """
    statement = select(Category).where(Category.id == category_id, Category.user_id == user_id)
    category = session.exec(statement).first()
    return category