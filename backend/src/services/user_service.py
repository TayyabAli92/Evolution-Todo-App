from sqlmodel import Session, select
from typing import Optional
from ..models.user import User, UserCreate, UserUpdate, UserPublic
from ..security.auth import get_password_hash, verify_password, validate_email, validate_password_strength
from datetime import datetime


class UserService:
    @staticmethod
    def create_user_new(session: Session, user_create: UserCreate) -> UserPublic:
        """Create a new user with integer ID and username."""
        # Validate email format
        if not validate_email(user_create.email):
            raise ValueError("Invalid email format")

        # Validate password strength
        is_valid, message = validate_password_strength(user_create.password)
        if not is_valid:
            raise ValueError(f"Password validation failed: {message}")

        # Check if user already exists
        statement = select(User).where(User.email == user_create.email)
        existing_user = session.exec(statement).first()
        if existing_user:
            raise ValueError("User with this email already exists")

        # Check if username already exists
        statement = select(User).where(User.username == user_create.username)
        existing_username_user = session.exec(statement).first()
        if existing_username_user:
            raise ValueError("User with this username already exists")

        # Hash the password
        hashed_password = get_password_hash(user_create.password)

        # Create the user
        user = User(
            username=user_create.username,
            email=user_create.email,
            password_hash=hashed_password
        )

        session.add(user)
        session.commit()
        session.refresh(user)

        # Return public user data (without password hash)
        return UserPublic(
            id=user.id,
            username=user.username,
            email=user.email,
            created_at=user.created_at
        )

    @staticmethod
    def authenticate_user_new(session: Session, email: str, password: str) -> Optional[UserPublic]:
        """Authenticate a user by email and password."""
        statement = select(User).where(User.email == email)
        user = session.exec(statement).first()

        if not user or not verify_password(password, user.password_hash):
            return None

        # Return public user data (without password hash)
        return UserPublic(
            id=user.id,
            username=user.username,
            email=user.email,
            created_at=user.created_at
        )

    @staticmethod
    def get_user_by_email(session: Session, email: str) -> Optional[UserPublic]:
        """Get a user by email address."""
        statement = select(User).where(User.email == email)
        user = session.exec(statement).first()
        if user:
            return UserPublic(
                id=user.id,
                username=user.username,
                email=user.email
            )
        return None

    @staticmethod
    def get_user_by_id_new(session: Session, user_id: int) -> Optional[UserPublic]:
        """Get a user by ID."""
        statement = select(User).where(User.id == user_id)
        user = session.exec(statement).first()

        if not user:
            return None

        # Return public user data (without password hash)
        return UserPublic(
            id=user.id,
            username=user.username,
            email=user.email,
            created_at=user.created_at
        )

    @staticmethod
    def update_user_new(session: Session, user_id: int, user_update: UserUpdate) -> Optional[UserPublic]:
        """Update a user."""
        statement = select(User).where(User.id == user_id)
        user = session.exec(statement).first()

        if not user:
            return None

        # Update fields if provided
        if user_update.email is not None:
            # Check if new email is already taken by another user
            statement_check = select(User).where(User.email == user_update.email)
            existing_user = session.exec(statement_check).first()
            if existing_user and existing_user.id != user_id:
                raise ValueError("Email already taken by another user")
            user.email = user_update.email

        if user_update.username is not None:
            # Check if new username is already taken by another user
            statement_check = select(User).where(User.username == user_update.username)
            existing_user = session.exec(statement_check).first()
            if existing_user and existing_user.id != user_id:
                raise ValueError("Username already taken by another user")
            user.username = user_update.username

        if user_update.password is not None:
            # Validate password strength before hashing
            is_valid, message = validate_password_strength(user_update.password)
            if not is_valid:
                raise ValueError(f"Password validation failed: {message}")
            user.password_hash = get_password_hash(user_update.password)

        session.add(user)
        session.commit()
        session.refresh(user)

        # Return public user data (without password hash)
        return UserPublic(
            id=user.id,
            username=user.username,
            email=user.email,
            created_at=user.created_at
        )

    @staticmethod
    def delete_user_new(session: Session, user_id: int) -> bool:
        """Delete a user."""
        statement = select(User).where(User.id == user_id)
        user = session.exec(statement).first()

        if not user:
            return False

        session.delete(user)
        session.commit()
        return True