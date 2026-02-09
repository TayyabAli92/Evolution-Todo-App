import logging
from datetime import datetime
from typing import Optional
from uuid import UUID
from ..models.user import User
from ..models.todo import Todo
from ..models.category import Category
from sqlmodel import Session


# Configure logger for security events
security_logger = logging.getLogger("security")
security_logger.setLevel(logging.INFO)

# Create file handler for security events
security_handler = logging.FileHandler("security_events.log")
security_handler.setLevel(logging.INFO)

# Create formatter for security events
security_formatter = logging.Formatter(
    "%(asctime)s - SECURITY - %(levelname)s - %(message)s"
)
security_handler.setFormatter(security_formatter)

# Add handler to logger
security_logger.addHandler(security_handler)


def log_security_event(
    event_type: str,
    user_id: Optional[int] = None,
    resource_type: Optional[str] = None,
    resource_id: Optional[UUID] = None,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None,
    details: Optional[str] = None
):
    """
    Log a security event with relevant context.

    Args:
        event_type: Type of security event (e.g., 'access_denied', 'unauthorized_access_attempt')
        user_id: ID of the user involved in the event
        resource_type: Type of resource (e.g., 'todo', 'category', 'user')
        resource_id: ID of the specific resource
        ip_address: IP address of the request
        user_agent: User agent string of the request
        details: Additional details about the event
    """
    event_details = f"Event: {event_type}"

    if user_id:
        event_details += f", User: {user_id}"

    if resource_type and resource_id:
        event_details += f", Resource: {resource_type}/{resource_id}"

    if ip_address:
        event_details += f", IP: {ip_address}"

    if user_agent:
        event_details += f", User-Agent: {user_agent}"

    if details:
        event_details += f", Details: {details}"

    security_logger.info(event_details)


def log_access_denied(
    user_id: Optional[int],
    resource_type: str,
    resource_id: UUID,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None,
    reason: Optional[str] = None
):
    """Log when a user is denied access to a resource."""
    log_security_event(
        event_type="access_denied",
        user_id=user_id,
        resource_type=resource_type,
        resource_id=resource_id,
        ip_address=ip_address,
        user_agent=user_agent,
        details=f"Reason: {reason}" if reason else None
    )


def log_unauthorized_access_attempt(
    user_id: Optional[int],
    resource_type: str,
    resource_id: UUID,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None
):
    """Log when a user attempts to access a resource they're not authorized to access."""
    log_security_event(
        event_type="unauthorized_access_attempt",
        user_id=user_id,
        resource_type=resource_type,
        resource_id=resource_id,
        ip_address=ip_address,
        user_agent=user_agent
    )


def log_data_isolation_bypass_attempt(
    requesting_user_id: int,
    target_user_id: int,
    resource_type: str,
    resource_id: UUID,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None
):
    """Log when a user attempts to access another user's data."""
    log_security_event(
        event_type="data_isolation_bypass_attempt",
        user_id=requesting_user_id,
        resource_type=resource_type,
        resource_id=resource_id,
        ip_address=ip_address,
        user_agent=user_agent,
        details=f"Target user: {target_user_id}"
    )


def log_successful_access(
    user_id: int,
    resource_type: str,
    resource_id: UUID,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None
):
    """Log when a user successfully accesses a resource."""
    log_security_event(
        event_type="successful_access",
        user_id=user_id,
        resource_type=resource_type,
        resource_id=resource_id,
        ip_address=ip_address,
        user_agent=user_agent
    )


def log_user_authentication_success(
    user_id: int,
    email: str,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None
):
    """Log when a user successfully authenticates."""
    log_security_event(
        event_type="authentication_success",
        user_id=user_id,
        ip_address=ip_address,
        user_agent=user_agent,
        details=f"Email: {email}"
    )


def log_user_authentication_failure(
    email: str,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None,
    reason: Optional[str] = None
):
    """Log when a user fails to authenticate."""
    log_security_event(
        event_type="authentication_failure",
        resource_type="user",
        resource_id=None,
        ip_address=ip_address,
        user_agent=user_agent,
        details=f"Email: {email}, Reason: {reason}" if reason else f"Email: {email}"
    )


def log_user_registration(
    user_id: int,
    email: str,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None
):
    """Log when a new user registers."""
    log_security_event(
        event_type="user_registration",
        user_id=user_id,
        ip_address=ip_address,
        user_agent=user_agent,
        details=f"Email: {email}"
    )


def log_token_refresh_attempt(
    user_id: int,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None
):
    """Log when a user attempts to refresh their token."""
    log_security_event(
        event_type="token_refresh_attempt",
        user_id=user_id,
        ip_address=ip_address,
        user_agent=user_agent
    )


def log_token_refresh_success(
    user_id: int,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None
):
    """Log when a user successfully refreshes their token."""
    log_security_event(
        event_type="token_refresh_success",
        user_id=user_id,
        ip_address=ip_address,
        user_agent=user_agent
    )


def log_token_refresh_failure(
    user_id: Optional[int],
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None,
    reason: Optional[str] = None
):
    """Log when a user fails to refresh their token."""
    log_security_event(
        event_type="token_refresh_failure",
        user_id=user_id,
        ip_address=ip_address,
        user_agent=user_agent,
        details=f"Reason: {reason}" if reason else None
    )