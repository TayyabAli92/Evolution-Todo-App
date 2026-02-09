from sqlmodel import Session
from uuid import UUID
from typing import Optional
from ..models.user import User
from ..models.todo import Todo
from ..models.category import Category
from ..db.utils import get_user_by_id, get_todo_by_id, get_category_by_id
from .logging import log_access_denied, log_unauthorized_access_attempt, log_data_isolation_bypass_attempt, log_successful_access


def can_user_access_todo(session: Session, user_id: int, todo_id: UUID, ip_address: Optional[str] = None, user_agent: Optional[str] = None) -> bool:
    """Check if a user can access a specific todo."""
    todo = get_todo_by_id(session, todo_id, user_id)
    if todo is not None:
        log_successful_access(user_id, "todo", todo_id, ip_address, user_agent)
        return True
    else:
        log_unauthorized_access_attempt(user_id, "todo", todo_id, ip_address, user_agent)
        return False


def can_user_access_category(session: Session, user_id: int, category_id: UUID, ip_address: Optional[str] = None, user_agent: Optional[str] = None) -> bool:
    """Check if a user can access a specific category."""
    category = get_category_by_id(session, category_id, user_id)
    if category is not None:
        log_successful_access(user_id, "category", category_id, ip_address, user_agent)
        return True
    else:
        log_unauthorized_access_attempt(user_id, "category", category_id, ip_address, user_agent)
        return False


def can_user_modify_todo(session: Session, user_id: int, todo_id: UUID, ip_address: Optional[str] = None, user_agent: Optional[str] = None) -> bool:
    """Check if a user can modify a specific todo."""
    # For now, users can only modify their own todos
    return can_user_access_todo(session, user_id, todo_id, ip_address, user_agent)


def can_user_modify_category(session: Session, user_id: int, category_id: UUID, ip_address: Optional[str] = None, user_agent: Optional[str] = None) -> bool:
    """Check if a user can modify a specific category."""
    # For now, users can only modify their own categories
    return can_user_access_category(session, user_id, category_id, ip_address, user_agent)


def can_user_delete_todo(session: Session, user_id: int, todo_id: UUID, ip_address: Optional[str] = None, user_agent: Optional[str] = None) -> bool:
    """Check if a user can delete a specific todo."""
    # For now, users can only delete their own todos
    return can_user_access_todo(session, user_id, todo_id, ip_address, user_agent)


def can_user_delete_category(session: Session, user_id: int, category_id: UUID, ip_address: Optional[str] = None, user_agent: Optional[str] = None) -> bool:
    """Check if a user can delete a specific category."""
    # For now, users can only delete their own categories
    return can_user_access_category(session, user_id, category_id, ip_address, user_agent)


def check_user_ownership_of_todo(session: Session, user_id: int, todo_id: UUID, ip_address: Optional[str] = None, user_agent: Optional[str] = None) -> bool:
    """Check if a user owns a specific todo (used for more complex ownership checks)."""
    todo = get_todo_by_id(session, todo_id, user_id)
    if todo is not None and todo.user_id == user_id:
        log_successful_access(user_id, "todo", todo_id, ip_address, user_agent)
        return True
    else:
        if todo is not None:
            # User attempted to access a todo owned by another user
            log_data_isolation_bypass_attempt(user_id, todo.user_id, "todo", todo_id, ip_address, user_agent)
        else:
            # User attempted to access a non-existent todo
            log_unauthorized_access_attempt(user_id, "todo", todo_id, ip_address, user_agent)
        return False


def check_user_ownership_of_category(session: Session, user_id: int, category_id: UUID, ip_address: Optional[str] = None, user_agent: Optional[str] = None) -> bool:
    """Check if a user owns a specific category (used for more complex ownership checks)."""
    category = get_category_by_id(session, category_id, user_id)
    if category is not None and category.user_id == user_id:
        log_successful_access(user_id, "category", category_id, ip_address, user_agent)
        return True
    else:
        if category is not None:
            # User attempted to access a category owned by another user
            log_data_isolation_bypass_attempt(user_id, category.user_id, "category", category_id, ip_address, user_agent)
        else:
            # User attempted to access a non-existent category
            log_unauthorized_access_attempt(user_id, "category", category_id, ip_address, user_agent)
        return False