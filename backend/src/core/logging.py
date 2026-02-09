import logging
from typing import Dict, Any
import json
from datetime import datetime


class UserScopedFormatter(logging.Formatter):
    """
    Custom formatter that adds user-scoped information to log records
    """
    def format(self, record):
        # Add user_id if available in the record
        if hasattr(record, 'user_id'):
            record.user_id = record.user_id
        else:
            record.user_id = 'unknown'

        # Call the parent format method
        return super().format(record)


def setup_logging():
    """
    Set up logging configuration with user-scoped fields
    """
    # Create formatter with user_id and other contextual info
    formatter = UserScopedFormatter(
        '{"timestamp": "%(asctime)s", "level": "%(levelname)s", "module": "%(module)s", '
        '"function": "%(funcName)s", "line": %(lineno)d, "user_id": "%(user_id)s", '
        '"message": "%(message)s"}'
    )

    # Get the root logger
    logger = logging.getLogger()

    # Set level
    logger.setLevel(logging.INFO)

    # Create console handler
    console_handler = logging.StreamHandler()
    console_handler.setFormatter(formatter)

    # Add handler to logger
    if not logger.handlers:
        logger.addHandler(console_handler)

    return logger


def log_user_action(user_id: str, action: str, details: Dict[str, Any] = None):
    """
    Log a user action with user-scoped information
    """
    logger = logging.getLogger(__name__)

    extra = {
        'user_id': user_id
    }

    if details:
        extra.update(details)

    logger.info(f"User action: {action}", extra=extra)


def log_api_request(user_id: str, endpoint: str, method: str, response_status: int, duration_ms: float):
    """
    Log an API request with user-scoped information
    """
    logger = logging.getLogger(__name__)

    details = {
        'user_id': user_id,
        'endpoint': endpoint,
        'method': method,
        'response_status': response_status,
        'duration_ms': duration_ms
    }

    logger.info("API request", extra=details)


# Initialize logging when module is imported
setup_logging()