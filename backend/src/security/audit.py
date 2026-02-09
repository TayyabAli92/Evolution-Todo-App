import logging
from datetime import datetime
from typing import Optional
from uuid import UUID
from sqlmodel import Session
from sqlalchemy import create_engine, Column, Integer, String, DateTime, Text, Boolean
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from ..core.config import settings


# Define SQLAlchemy base for audit models
Base = declarative_base()


class SecurityAuditTrail(Base):
    """
    Model for tracking security events and audit trails.
    """
    __tablename__ = "security_audit_trails"

    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.utcnow, nullable=False)
    event_type = Column(String(100), nullable=False)  # e.g., 'login', 'access_denied', 'data_access', 'failed_login'
    user_id = Column(String(36))  # UUID as string
    resource_type = Column(String(50))  # e.g., 'todo', 'category', 'user'
    resource_id = Column(String(36))  # UUID as string
    ip_address = Column(String(45))  # Support IPv6 addresses
    user_agent = Column(Text)
    success = Column(Boolean, default=True)
    details = Column(Text)  # Additional event-specific details


# Configure audit logger
audit_logger = logging.getLogger("security.audit")
audit_logger.setLevel(logging.INFO)

# Create file handler for audit events
audit_handler = logging.FileHandler("security_audit.log")
audit_handler.setLevel(logging.INFO)

# Create formatter for audit events
audit_formatter = logging.Formatter(
    "%(asctime)s - AUDIT - %(levelname)s - %(message)s"
)
audit_handler.setFormatter(audit_formatter)

# Add handler to logger
audit_logger.addHandler(audit_handler)


def init_audit_db():
    """
    Initialize the audit database tables.
    """
    engine = create_engine(settings.DATABASE_URL)
    Base.metadata.create_all(bind=engine)


def log_security_event(
    event_type: str,
    user_id: Optional[UUID] = None,
    resource_type: Optional[str] = None,
    resource_id: Optional[UUID] = None,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None,
    success: bool = True,
    details: Optional[str] = None
):
    """
    Log a security event to both database and file.

    Args:
        event_type: Type of security event (e.g., 'login', 'access_denied')
        user_id: ID of the user involved in the event
        resource_type: Type of resource (e.g., 'todo', 'category')
        resource_id: ID of the specific resource
        ip_address: IP address of the request
        user_agent: User agent string of the request
        success: Whether the action was successful
        details: Additional details about the event
    """
    # Create audit record in database
    engine = create_engine(settings.DATABASE_URL)
    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    db = SessionLocal()

    try:
        audit_record = SecurityAuditTrail(
            event_type=event_type,
            user_id=str(user_id) if user_id else None,
            resource_type=resource_type,
            resource_id=str(resource_id) if resource_id else None,
            ip_address=ip_address,
            user_agent=user_agent,
            success=success,
            details=details
        )

        db.add(audit_record)
        db.commit()
        db.refresh(audit_record)
    except Exception as e:
        # Even if DB logging fails, log to file
        audit_logger.error(f"Failed to log audit event to database: {str(e)}")
    finally:
        db.close()

    # Also log to file
    event_details = f"Event: {event_type}, Success: {success}"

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

    if success:
        audit_logger.info(event_details)
    else:
        audit_logger.warning(event_details)


def log_user_login(
    user_id: UUID,
    email: str,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None,
    success: bool = True
):
    """Log user login event."""
    log_security_event(
        event_type="user_login",
        user_id=user_id,
        ip_address=ip_address,
        user_agent=user_agent,
        success=success,
        details=f"Email: {email}"
    )


def log_user_logout(
    user_id: UUID,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None
):
    """Log user logout event."""
    log_security_event(
        event_type="user_logout",
        user_id=user_id,
        ip_address=ip_address,
        user_agent=user_agent,
        success=True
    )


def log_failed_login(
    email: str,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None,
    reason: Optional[str] = None
):
    """Log failed login attempt."""
    log_security_event(
        event_type="failed_login",
        ip_address=ip_address,
        user_agent=user_agent,
        success=False,
        details=f"Email: {email}, Reason: {reason}" if reason else f"Email: {email}"
    )


def log_data_access(
    user_id: UUID,
    resource_type: str,
    resource_id: UUID,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None
):
    """Log data access event."""
    log_security_event(
        event_type="data_access",
        user_id=user_id,
        resource_type=resource_type,
        resource_id=resource_id,
        ip_address=ip_address,
        user_agent=user_agent,
        success=True
    )


def log_access_denied(
    user_id: Optional[UUID],
    resource_type: str,
    resource_id: UUID,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None,
    reason: Optional[str] = None
):
    """Log access denied event."""
    log_security_event(
        event_type="access_denied",
        user_id=user_id,
        resource_type=resource_type,
        resource_id=resource_id,
        ip_address=ip_address,
        user_agent=user_agent,
        success=False,
        details=f"Reason: {reason}" if reason else None
    )


def log_data_modification(
    user_id: UUID,
    resource_type: str,
    resource_id: UUID,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None,
    action: str = "modify"  # 'create', 'update', 'delete'
):
    """Log data modification event."""
    log_security_event(
        event_type=f"data_{action}",
        user_id=user_id,
        resource_type=resource_type,
        resource_id=resource_id,
        ip_address=ip_address,
        user_agent=user_agent,
        success=True,
        details=f"Action: {action}"
    )


def log_suspicious_activity(
    user_id: Optional[UUID],
    activity_type: str,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None,
    details: Optional[str] = None
):
    """Log suspicious activity."""
    log_security_event(
        event_type="suspicious_activity",
        user_id=user_id,
        ip_address=ip_address,
        user_agent=user_agent,
        success=False,
        details=f"Activity: {activity_type}, {details}" if details else f"Activity: {activity_type}"
    )


def get_audit_trails(
    session: Session,
    event_type: Optional[str] = None,
    user_id: Optional[UUID] = None,
    days_back: int = 30
) -> list:
    """
    Retrieve audit trails based on filters.

    Args:
        session: Database session
        event_type: Specific event type to filter
        user_id: Specific user ID to filter
        days_back: Number of days back to retrieve

    Returns:
        List of audit trail records
    """
    from datetime import datetime, timedelta
    from sqlalchemy import text

    query = "SELECT * FROM security_audit_trails WHERE timestamp >= :date_start"
    params = {"date_start": datetime.utcnow() - timedelta(days=days_back)}

    if event_type:
        query += " AND event_type = :event_type"
        params["event_type"] = event_type

    if user_id:
        query += " AND user_id = :user_id"
        params["user_id"] = str(user_id)

    query += " ORDER BY timestamp DESC LIMIT 100"

    result = session.execute(text(query), params)
    return result.fetchall()


def cleanup_old_audit_records(session: Session, days_to_keep: int = 90):
    """
    Remove audit records older than specified days.

    Args:
        session: Database session
        days_to_keep: Number of days to keep records
    """
    from datetime import datetime, timedelta
    from sqlalchemy import text

    cutoff_date = datetime.utcnow() - timedelta(days=days_to_keep)
    query = "DELETE FROM security_audit_trails WHERE timestamp < :cutoff_date"
    session.execute(text(query), {"cutoff_date": cutoff_date})
    session.commit()