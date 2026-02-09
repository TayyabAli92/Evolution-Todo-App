from fastapi import APIRouter, Depends, HTTPException, status, Request
from sqlmodel import Session
from typing import Dict, Any
import logging
from datetime import datetime
from pydantic import BaseModel
from ..db.database import get_session
from ..models.user import UserCreate, UserPublic
from ..services.auth_service import auth_service
from ..utils.auth import authenticate_user
from ..middleware.auth import get_current_user
from datetime import datetime

# Setup detailed logging
logger = logging.getLogger(__name__)

router = APIRouter(prefix="/auth", tags=["Authentication"])


class LoginRequest(BaseModel):
    email: str
    password: str


class LoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserPublic

class RegisterResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserPublic


class RefreshTokenRequest(BaseModel):
    refresh_token: str


class RefreshTokenResponse(BaseModel):
    success: bool
    access_token: str
    refresh_token: str = None


class ErrorResponse(BaseModel):
    success: bool
    error: str
    details: Dict[str, Any] = {}


@router.post("/login", response_model=LoginResponse)
def login(request: Request, login_request: LoginRequest, session: Session = Depends(get_session)) -> LoginResponse:
    """Login a user and return JWT token."""
    try:
        # LOG THE RAW REQUEST FOR DEBUGGING
        logger.info(f"Login request - URL: {request.url}, Method: {request.method}")
        logger.info(f"Login request headers: {dict(request.headers)}")
        logger.info(f"Login request data - email: {login_request.email}")

        # Authenticate user using the auth service
        user = auth_service.authenticate_user(
            session=session,
            email=login_request.email,
            password=login_request.password
        )

        if not user:
            error_msg = f"Login failed: Incorrect email or password for email: {login_request.email}"
            logger.warning(error_msg)

            # Return meaningful error response instead of empty object
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail={
                    "success": False,
                    "error": "Invalid email or password",
                    "details": {
                        "timestamp": str(datetime.now()),
                        "endpoint": "/api/auth/login"
                    }
                }
            )

        # Create access and refresh tokens using the auth service
        access_token = auth_service.create_access_token_for_user(user)
        refresh_token = auth_service.create_refresh_token_for_user(user)

        # Return successful login response
        logger.info(f"User logged in successfully: {user.email}")

        user_public = UserPublic(
            id=user.id,
            email=user.email,
            username=user.username,
            first_name=user.first_name,
            last_name=user.last_name,
            is_active=user.is_active,
            created_at=user.created_at,
            updated_at=user.updated_at
        )

        return LoginResponse(
            access_token=access_token,
            token_type="bearer",
            user=user_public
        )

    except HTTPException:
        # Re-raise HTTP exceptions with proper details
        raise
    except Exception as e:
        error_msg = f"Unexpected error during login: {str(e)}"
        logger.error(error_msg)

        # Return meaningful error response instead of empty object
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail={
                "success": False,
                "error": "An internal server error occurred during login",
                "details": {
                    "message": str(e),
                    "timestamp": str(datetime.now()),
                    "endpoint": "/api/auth/login"
                }
            }
        )


@router.post("/refresh", response_model=RefreshTokenResponse)
def refresh_token(request: Request, refresh_request: RefreshTokenRequest, session: Session = Depends(get_session)) -> RefreshTokenResponse:
    """Refresh the access token using a refresh token."""
    try:
        logger.info(f"Refresh token request - URL: {request.url}, Method: {request.method}")

        # Validate the refresh token and get user
        user = auth_service.verify_refresh_token(session, refresh_request.refresh_token)

        if not user:
            logger.warning("Invalid or expired refresh token")
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail={
                    "success": False,
                    "error": "Invalid refresh token",
                    "details": {
                        "timestamp": str(datetime.now()),
                        "endpoint": "/api/auth/refresh"
                    }
                }
            )

        # Create new access and refresh tokens
        new_access_token = auth_service.create_access_token_for_user(user)
        new_refresh_token = auth_service.create_refresh_token_for_user(user)

        logger.info(f"Access token refreshed successfully for user: {user.email}")

        return RefreshTokenResponse(
            success=True,
            access_token=new_access_token,
            refresh_token=new_refresh_token
        )

    except HTTPException:
        # Re-raise HTTP exceptions with proper details
        raise
    except Exception as e:
        error_msg = f"Unexpected error during token refresh: {str(e)}"
        logger.error(error_msg)

        # Return meaningful error response instead of empty object
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail={
                "success": False,
                "error": "An internal server error occurred during token refresh",
                "details": {
                    "message": str(e),
                    "timestamp": str(datetime.now()),
                    "endpoint": "/api/auth/refresh"
                }
            }
        )


@router.post("/logout")
def logout() -> Dict[str, Any]:
    """Logout a user (client-side token removal is sufficient)."""
    return {
        "success": True,
        "message": "Successfully logged out"
    }


@router.get("/me", response_model=UserPublic)
def read_users_me(current_user: UserPublic = Depends(get_current_user)) -> UserPublic:
    """Get the current authenticated user."""
    return current_user


@router.post("/register", response_model=RegisterResponse)
def register(request: Request, user_create: UserCreate, session: Session = Depends(get_session)) -> RegisterResponse:
    """Register a new user and return authentication tokens."""
    try:
        # LOG THE RAW REQUEST FOR DEBUGGING
        logger.info(f"Register request - URL: {request.url}, Method: {request.method}")
        logger.info(f"Register request headers: {dict(request.headers)}")

        # Create user using the auth service
        user_public = auth_service.create_user(session, user_create)

        # Create access and refresh tokens for the newly registered user
        access_token = auth_service.create_access_token_for_user(user_public)
        refresh_token = auth_service.create_refresh_token_for_user(user_public)

        # Log successful registration with tokens
        logger.info(f"User registered and authenticated successfully: {user_public.email}")

        # Return successful registration response with tokens
        return RegisterResponse(
            access_token=access_token,
            token_type="bearer",
            user=user_public
        )

    except HTTPException:
        # Re-raise HTTP exceptions with proper details
        raise
    except Exception as e:
        error_msg = f"Unexpected error during registration: {str(e)}"
        logger.error(error_msg)

        # Return meaningful error response instead of empty object
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail={
                "success": False,
                "error": "An internal server error occurred during registration",
                "details": {
                    "message": str(e),
                    "timestamp": str(datetime.now()),
                    "endpoint": "/api/auth/register"
                }
            }
        )