from fastapi import HTTPException, Request, status
from fastapi.responses import JSONResponse
from typing import Dict, Any
import logging


logger = logging.getLogger(__name__)


class APIError(HTTPException):
    """Base API error class"""
    def __init__(self, status_code: int, detail: str, error_code: str = None):
        super().__init__(status_code=status_code, detail=detail)
        self.error_code = error_code


class ValidationError(APIError):
    """Validation error"""
    def __init__(self, detail: str):
        super().__init__(status.HTTP_400_BAD_REQUEST, detail, "VALIDATION_ERROR")


class AuthenticationError(APIError):
    """Authentication error"""
    def __init__(self, detail: str = "Not authenticated"):
        super().__init__(status.HTTP_401_UNAUTHORIZED, detail, "AUTH_ERROR")


class AuthorizationError(APIError):
    """Authorization error"""
    def __init__(self, detail: str = "Not authorized"):
        super().__init__(status.HTTP_403_FORBIDDEN, detail, "AUTHORIZATION_ERROR")


class NotFoundError(APIError):
    """Not found error"""
    def __init__(self, detail: str = "Resource not found"):
        super().__init__(status.HTTP_404_NOT_FOUND, detail, "NOT_FOUND")


class ConflictError(APIError):
    """Conflict error"""
    def __init__(self, detail: str = "Conflict"):
        super().__init__(status.HTTP_409_CONFLICT, detail, "CONFLICT")


async def http_exception_handler(request: Request, exc: HTTPException):
    """Global HTTP exception handler"""
    logger.error(f"HTTP Exception: {exc.status_code} - {exc.detail}")
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "error": {
                "code": getattr(exc, 'error_code', 'HTTP_ERROR'),
                "message": str(exc.detail),
                "status_code": exc.status_code
            }
        }
    )


async def validation_exception_handler(request: Request, exc: Exception):
    """Global validation exception handler"""
    logger.error(f"Validation Exception: {str(exc)}")
    return JSONResponse(
        status_code=status.HTTP_400_BAD_REQUEST,
        content={
            "error": {
                "code": "VALIDATION_ERROR",
                "message": "Validation failed",
                "status_code": status.HTTP_400_BAD_REQUEST,
                "details": str(exc)
            }
        }
    )


async def general_exception_handler(request: Request, exc: Exception):
    """Global general exception handler"""
    logger.error(f"General Exception: {str(exc)}")
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "error": {
                "code": "INTERNAL_ERROR",
                "message": "Internal server error",
                "status_code": status.HTTP_500_INTERNAL_SERVER_ERROR
            }
        }
    )