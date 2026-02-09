from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from sqlmodel import Session
from typing import Optional
import jwt
from datetime import datetime, timedelta
from passlib.context import CryptContext
import os
from dotenv import load_dotenv

from db.session import get_session
from models.user import User, UserCreate, UserLogin, Token, TokenData
from services.auth_service import authenticate_user, create_access_token, get_user_by_email, register_user, get_current_user

# Load environment variables
load_dotenv()

router = APIRouter()

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Secret key for JWT
SECRET_KEY = os.getenv("SECRET_KEY", "your-secret-key-change-in-production")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

@router.post("/register", response_model=dict)
def register(user_data: UserCreate, db: Session = Depends(get_session)):
    """
    Register a new user
    """
    # Check if user already exists
    existing_user = get_user_by_email(db, user_data.email)
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email already registered"
        )

    # Create new user
    user = register_user(db, user_data)

    # Generate access token
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )

    return {
        "id": user.id,
        "email": user.email,
        "first_name": user.first_name,
        "last_name": user.last_name,
        "access_token": access_token,
        "token_type": "bearer"
    }

@router.post("/login", response_model=dict)
def login(user_credentials: UserLogin, db: Session = Depends(get_session)):
    """
    Authenticate user and return access token with user data
    """
    user = authenticate_user(
        db,
        user_credentials.email,
        user_credentials.password
    )

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "email": user.email,
            "first_name": user.first_name,
            "last_name": user.last_name,
            "is_active": user.is_active
        }
    }

@router.get("/me", response_model=dict)
def get_current_user_endpoint(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_session)
):
    """
    Get current user information
    """
    current_user = get_current_user(token)

    # If we got a user from the token, try to get the full user details from DB
    if hasattr(current_user, 'email'):
        # Query the database for the full user object
        user_from_db = get_user_by_email(db, current_user.email)
        if user_from_db:
            return {
                "id": user_from_db.id,
                "email": user_from_db.email,
                "first_name": user_from_db.first_name,
                "last_name": user_from_db.last_name,
                "is_active": user_from_db.is_active,
                "created_at": user_from_db.created_at
            }

    # Fallback to the token user data
    return {
        "id": getattr(current_user, 'id', None),
        "email": getattr(current_user, 'email', None),
        "first_name": getattr(current_user, 'first_name', None),
        "last_name": getattr(current_user, 'last_name', None),
        "is_active": getattr(current_user, 'is_active', True)
    }


@router.post("/refresh")
def refresh_token(refresh_token: str = None):
    """
    Refresh access token using refresh token
    """
    if not refresh_token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Refresh token required",
            headers={"WWW-Authenticate": "Bearer"},
        )

    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate refresh token",
        headers={"WWW-Authenticate": "Bearer"},
    )

    try:
        payload = jwt.decode(refresh_token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        exp: int = payload.get("exp")

        if email is None or exp is None:
            raise credentials_exception

        # Check if refresh token is expired
        if datetime.fromtimestamp(exp) < datetime.utcnow():
            raise credentials_exception
    except jwt.JWTError:
        raise credentials_exception

    # Generate new access token
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": email}, expires_delta=access_token_expires
    )

    return {"access_token": access_token, "token_type": "bearer"}