from fastapi import HTTPException, status
from sqlmodel import Session
from uuid import UUID
from typing import Optional
from .permissions import (
    can_user_access_todo,
    can_user_access_category,
    can_user_modify_todo,
    can_user_modify_category,
    can_user_delete_todo,
    can_user_delete_category,
    check_user_ownership_of_todo,
    check_user_ownership_of_category
)
from .logging import log_unauthorized_access_attempt


def validate_user_can_access_todo(
    session: Session,
    user_id: UUID,
    todo_id: UUID,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None,
    raise_exception: bool = True
) -> bool:
    """
    Validate that a user can access a specific todo.

    Args:
        session: Database session
        user_id: ID of the user requesting access
        todo_id: ID of the todo being accessed
        ip_address: IP address of the request
        user_agent: User agent of the request
        raise_exception: Whether to raise an exception if validation fails

    Returns:
        bool: True if user can access the todo, False otherwise
    """
    has_permission = can_user_access_todo(
        session=session,
        user_id=user_id,
        todo_id=todo_id,
        ip_address=ip_address,
        user_agent=user_agent
    )

    if not has_permission and raise_exception:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo not found"
        )

    return has_permission


def validate_user_can_access_category(
    session: Session,
    user_id: UUID,
    category_id: UUID,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None,
    raise_exception: bool = True
) -> bool:
    """
    Validate that a user can access a specific category.

    Args:
        session: Database session
        user_id: ID of the user requesting access
        category_id: ID of the category being accessed
        ip_address: IP address of the request
        user_agent: User agent of the request
        raise_exception: Whether to raise an exception if validation fails

    Returns:
        bool: True if user can access the category, False otherwise
    """
    has_permission = can_user_access_category(
        session=session,
        user_id=user_id,
        category_id=category_id,
        ip_address=ip_address,
        user_agent=user_agent
    )

    if not has_permission and raise_exception:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found"
        )

    return has_permission


def validate_user_can_modify_todo(
    session: Session,
    user_id: UUID,
    todo_id: UUID,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None,
    raise_exception: bool = True
) -> bool:
    """
    Validate that a user can modify a specific todo.

    Args:
        session: Database session
        user_id: ID of the user requesting modification
        todo_id: ID of the todo being modified
        ip_address: IP address of the request
        user_agent: User agent of the request
        raise_exception: Whether to raise an exception if validation fails

    Returns:
        bool: True if user can modify the todo, False otherwise
    """
    has_permission = can_user_modify_todo(
        session=session,
        user_id=user_id,
        todo_id=todo_id,
        ip_address=ip_address,
        user_agent=user_agent
    )

    if not has_permission and raise_exception:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo not found"
        )

    return has_permission


def validate_user_can_modify_category(
    session: Session,
    user_id: UUID,
    category_id: UUID,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None,
    raise_exception: bool = True
) -> bool:
    """
    Validate that a user can modify a specific category.

    Args:
        session: Database session
        user_id: ID of the user requesting modification
        category_id: ID of the category being modified
        ip_address: IP address of the request
        user_agent: User agent of the request
        raise_exception: Whether to raise an exception if validation fails

    Returns:
        bool: True if user can modify the category, False otherwise
    """
    has_permission = can_user_modify_category(
        session=session,
        user_id=user_id,
        category_id=category_id,
        ip_address=ip_address,
        user_agent=user_agent
    )

    if not has_permission and raise_exception:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found"
        )

    return has_permission


def validate_user_can_delete_todo(
    session: Session,
    user_id: UUID,
    todo_id: UUID,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None,
    raise_exception: bool = True
) -> bool:
    """
    Validate that a user can delete a specific todo.

    Args:
        session: Database session
        user_id: ID of the user requesting deletion
        todo_id: ID of the todo being deleted
        ip_address: IP address of the request
        user_agent: User agent of the request
        raise_exception: Whether to raise an exception if validation fails

    Returns:
        bool: True if user can delete the todo, False otherwise
    """
    has_permission = can_user_delete_todo(
        session=session,
        user_id=user_id,
        todo_id=todo_id,
        ip_address=ip_address,
        user_agent=user_agent
    )

    if not has_permission and raise_exception:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo not found"
        )

    return has_permission


def validate_user_can_delete_category(
    session: Session,
    user_id: UUID,
    category_id: UUID,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None,
    raise_exception: bool = True
) -> bool:
    """
    Validate that a user can delete a specific category.

    Args:
        session: Database session
        user_id: ID of the user requesting deletion
        category_id: ID of the category being deleted
        ip_address: IP address of the request
        user_agent: User agent of the request
        raise_exception: Whether to raise an exception if validation fails

    Returns:
        bool: True if user can delete the category, False otherwise
    """
    has_permission = can_user_delete_category(
        session=session,
        user_id=user_id,
        category_id=category_id,
        ip_address=ip_address,
        user_agent=user_agent
    )

    if not has_permission and raise_exception:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found"
        )

    return has_permission


def validate_user_ownership_of_todo(
    session: Session,
    user_id: UUID,
    todo_id: UUID,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None,
    raise_exception: bool = True
) -> bool:
    """
    Validate that a user owns a specific todo.

    Args:
        session: Database session
        user_id: ID of the user claiming ownership
        todo_id: ID of the todo being validated
        ip_address: IP address of the request
        user_agent: User agent of the request
        raise_exception: Whether to raise an exception if validation fails

    Returns:
        bool: True if user owns the todo, False otherwise
    """
    has_ownership = check_user_ownership_of_todo(
        session=session,
        user_id=user_id,
        todo_id=todo_id,
        ip_address=ip_address,
        user_agent=user_agent
    )

    if not has_ownership and raise_exception:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo not found"
        )

    return has_ownership


def validate_user_ownership_of_category(
    session: Session,
    user_id: UUID,
    category_id: UUID,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None,
    raise_exception: bool = True
) -> bool:
    """
    Validate that a user owns a specific category.

    Args:
        session: Database session
        user_id: ID of the user claiming ownership
        category_id: ID of the category being validated
        ip_address: IP address of the request
        user_agent: User agent of the request
        raise_exception: Whether to raise an exception if validation fails

    Returns:
        bool: True if user owns the category, False otherwise
    """
    has_ownership = check_user_ownership_of_category(
        session=session,
        user_id=user_id,
        category_id=category_id,
        ip_address=ip_address,
        user_agent=user_agent
    )

    if not has_ownership and raise_exception:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found"
        )

    return has_ownership


def validate_cross_user_data_access(
    requesting_user_id: UUID,
    target_user_id: UUID,
    resource_type: str,
    resource_id: UUID,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None
) -> bool:
    """
    Validate that a user is not attempting to access another user's data.

    Args:
        requesting_user_id: ID of the user making the request
        target_user_id: ID of the user who owns the resource
        resource_type: Type of resource being accessed
        resource_id: ID of the resource being accessed
        ip_address: IP address of the request
        user_agent: User agent of the request

    Returns:
        bool: True if access is valid, False if it's cross-user access
    """
    if requesting_user_id != target_user_id:
        from .logging import log_data_isolation_bypass_attempt
        log_data_isolation_bypass_attempt(
            requesting_user_id=requesting_user_id,
            target_user_id=target_user_id,
            resource_type=resource_type,
            resource_id=resource_id,
            ip_address=ip_address,
            user_agent=user_agent
        )
        return False

    return True