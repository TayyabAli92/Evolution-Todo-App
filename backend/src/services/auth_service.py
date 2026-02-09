from sqlmodel import Session, select
from typing import Optional
from datetime import datetime, timedelta
from ..models.user import User, UserCreate, UserPublic
from ..utils.auth import get_password_hash, verify_password, create_access_token, create_refresh_token, verify_refresh_token
from ..models.session import Session as SessionModel
from fastapi import HTTPException, status
import uuid


class AuthService:
    """
    Service class for handling authentication-related operations
    """

    def __init__(self):
        pass

    def create_user(self, session: Session, user_create: UserCreate) -> UserPublic:
        """
        Create a new user with password hashing

        Args:
            session: Database session
            user_create: User creation data

        Returns:
            Created UserPublic object
        """
        # Check if passwords match
        if user_create.password != user_create.confirmPassword:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Passwords do not match"
            )

        # Check if user with email already exists
        existing_user_by_email = session.exec(select(User).where(User.email == user_create.email)).first()
        if existing_user_by_email:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Email already registered"
            )

        # Check if user with username already exists
        existing_user_by_username = session.exec(select(User).where(User.username == user_create.username)).first()
        if existing_user_by_username:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Username already taken"
            )

        # Hash the password
        password_hash = get_password_hash(user_create.password)

        # Create the user object
        user = User(
            username=user_create.username,
            email=user_create.email,
            first_name=getattr(user_create, 'first_name', None),
            last_name=getattr(user_create, 'last_name', None),
            password_hash=password_hash,
            is_active=True,
            created_at=datetime.utcnow(),
            updated_at=datetime.utcnow()
        )

        # Add to session and commit
        session.add(user)
        try:
            session.commit()
            session.refresh(user)
        except Exception as e:
            # Handle any database errors (like constraint violations)
            session.rollback()
            # Check if it's a unique constraint violation
            if "UNIQUE constraint failed" in str(e):
                # Determine which field caused the conflict
                if "user.email" in str(e):
                    raise HTTPException(
                        status_code=status.HTTP_409_CONFLICT,
                        detail="Email already registered"
                    )
                elif "user.username" in str(e):
                    raise HTTPException(
                        status_code=status.HTTP_409_CONFLICT,
                        detail="Username already taken"
                    )
                else:
                    raise HTTPException(
                        status_code=status.HTTP_409_CONFLICT,
                        detail="User data already exists"
                    )
            else:
                raise HTTPException(
                    status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                    detail="An error occurred during user registration"
                )

        # Return public representation
        return UserPublic(
            username=user.username,
            email=user.email,
            id=user.id,
            first_name=user.first_name,
            last_name=user.last_name,
            is_active=user.is_active,
            created_at=user.created_at,
            updated_at=user.updated_at
        )

    def authenticate_user(self, session: Session, email: str, password: str) -> Optional[User]:
        """
        Authenticate a user by email and password

        Args:
            session: Database session
            email: User's email
            password: Plain text password

        Returns:
            User object if authentication succeeds, None otherwise
        """
        # Find user by email
        user = session.exec(select(User).where(User.email == email)).first()

        if not user:
            # For security, don't distinguish between "user not found" and "wrong password"
            return None

        # Verify password
        if not verify_password(password, user.password_hash):
            return None

        return user

    def create_access_token_for_user(self, user: User) -> str:
        """
        Create an access token for a user

        Args:
            user: User object

        Returns:
            JWT access token string
        """
        # Create data to encode in the token
        data = {
            "sub": user.email,
            "user_id": str(user.id),
            "email": user.email
        }

        # Create and return the token
        token = create_access_token(data=data, expires_delta=timedelta(minutes=30))
        return token

    def create_refresh_token_for_user(self, user: User) -> str:
        """
        Create a refresh token for a user

        Args:
            user: User object

        Returns:
            JWT refresh token string
        """
        # Create data to encode in the token
        data = {
            "sub": user.email,
            "user_id": str(user.id),
            "email": user.email
        }

        # Create and return the refresh token
        token = create_refresh_token(data=data, expires_delta=timedelta(days=7))
        return token

    def verify_refresh_token(self, session: Session, refresh_token: str) -> Optional[User]:
        """
        Verify a refresh token and return the associated user

        Args:
            session: Database session
            refresh_token: Refresh token string

        Returns:
            User object if token is valid, None otherwise
        """
        try:
            # Verify the refresh token
            payload = verify_refresh_token(refresh_token)

            if payload:
                # Extract user information from the payload
                user_id = payload.get("user_id")

                # Fetch the user from the database
                user = self.get_user_by_id(session, uuid.UUID(user_id))

                # Check if the user exists and is active
                if user and user.is_active:
                    return user

        except Exception:
            # If token verification fails, return None
            return None

    def get_current_user_by_email(self, session: Session, email: str) -> Optional[User]:
        """
        Get user by email

        Args:
            session: Database session
            email: User's email

        Returns:
            User object if found, None otherwise
        """
        user = session.exec(select(User).where(User.email == email)).first()
        return user

    def get_user_by_id(self, session: Session, user_id: uuid.UUID) -> Optional[User]:
        """
        Get user by ID

        Args:
            session: Database session
            user_id: User's UUID

        Returns:
            User object if found, None otherwise
        """
        user = session.exec(select(User).where(User.id == user_id)).first()
        return user

    def update_user_password(self, session: Session, user: User, new_password: str) -> User:
        """
        Update user's password

        Args:
            session: Database session
            user: User object to update
            new_password: New plain text password

        Returns:
            Updated User object
        """
        # Hash the new password
        user.password_hash = get_password_hash(new_password)
        user.updated_at = datetime.utcnow()

        session.add(user)
        session.commit()
        session.refresh(user)

        return user

    def deactivate_user(self, session: Session, user: User) -> User:
        """
        Deactivate a user account

        Args:
            session: Database session
            user: User object to deactivate

        Returns:
            Updated User object
        """
        user.is_active = False
        user.updated_at = datetime.utcnow()

        session.add(user)
        session.commit()
        session.refresh(user)

        return user

    def activate_user(self, session: Session, user: User) -> User:
        """
        Activate a user account

        Args:
            session: Database session
            user: User object to activate

        Returns:
            Updated User object
        """
        user.is_active = True
        user.updated_at = datetime.utcnow()

        session.add(user)
        session.commit()
        session.refresh(user)

        return user


# Global instance of the auth service
auth_service = AuthService()