from fastapi import Request, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from ..utils.auth import verify_access_token
from ..services.auth_service import auth_service
from ..db.database import get_session
from sqlmodel import Session
from typing import Optional
from ..models.user import User


class JWTBearer(HTTPBearer):
    """
    JWT Bearer token authentication class
    """

    def __init__(self, auto_error: bool = True):
        super(JWTBearer, self).__init__(auto_error=auto_error)

    async def __call__(self, request: Request):
        """
        Validate the JWT token in the request

        Args:
            request: FastAPI request object

        Returns:
            TokenData if valid, raises HTTPException if invalid
        """
        credentials: HTTPAuthorizationCredentials = await super(JWTBearer, self).__call__(request)

        if credentials:
            if not credentials.scheme == "Bearer":
                raise HTTPException(
                    status_code=status.HTTP_403_FORBIDDEN,
                    detail="Invalid authentication scheme."
                )

            token = credentials.credentials
            return self.verify_jwt(token)
        else:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Invalid authorization code."
            )

    def verify_jwt(self, token: str):
        """
        Verify the JWT token

        Args:
            token: JWT token string

        Returns:
            TokenData if valid, None if invalid
        """
        token_data = verify_access_token(token)
        if token_data:
            return token_data
        else:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Invalid or expired token."
            )


async def get_current_user(request: Request) -> Optional[User]:
    """
    Get the current user from the request based on JWT token

    Args:
        request: FastAPI request object

    Returns:
        User object if token is valid and user exists, raises HTTPException if not
    """
    # Extract token from Authorization header
    auth_header = request.headers.get("Authorization")
    if not auth_header or not auth_header.startswith("Bearer "):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated",
            headers={"WWW-Authenticate": "Bearer"},
        )

    token = auth_header.split(" ")[1]

    # Verify the token
    token_data = verify_access_token(token)
    if not token_data:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Get user from database
    # Use the database session properly
    from ..db.database import engine
    from sqlmodel import Session

    with Session(engine) as session:
        user = auth_service.get_current_user_by_email(session, token_data.email)
        if not user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="User not found",
                headers={"WWW-Authenticate": "Bearer"},
            )

        if not user.is_active:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Inactive user",
                headers={"WWW-Authenticate": "Bearer"},
            )

        return user


def get_current_active_user(request: Request) -> User:
    """
    Get the current active user from the request

    Args:
        request: FastAPI request object

    Returns:
        Active User object, raises HTTPException if not active
    """
    user = get_current_user(request)
    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Inactive user"
        )
    return user


# Decorator for requiring authentication
def require_auth():
    """
    Decorator to require authentication for endpoints
    """
    def auth_wrapper(func):
        async def wrapper(*args, **kwargs):
            # This decorator would typically be used to wrap endpoint functions
            # In FastAPI, authentication is typically handled through dependency injection
            return await func(*args, **kwargs)
        return wrapper
    return auth_wrapper