from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select
from datetime import datetime, timedelta, timezone
from app.database import get_session
from app.models import User, Session as UserSession
from app.models.schemas import UserSignup, UserLogin, Token, LoginResponse, UserResponse
from app.auth import get_password_hash, verify_password, create_access_token, get_current_user
from app.config import settings


router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/register", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
async def register(user_data: UserSignup, session: Session = Depends(get_session)):
    """Register a new user account."""
    try:
        # Check username uniqueness
        statement = select(User).where(User.username == user_data.username)
        existing_user = session.exec(statement).first()
        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Username already registered"
            )

        # Check email uniqueness
        statement = select(User).where(User.email == user_data.email)
        existing_email = session.exec(statement).first()
        if existing_email:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered"
            )

        # Hash password and create user
        hashed_password = get_password_hash(user_data.password)
        new_user = User(
            username=user_data.username,
            email=user_data.email,
            password=hashed_password
        )

        session.add(new_user)
        session.commit()
        session.refresh(new_user)

        return new_user
    except HTTPException:
        raise
    except Exception as e:
        print(f"Signup error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error creating user: {str(e)}"
        )


@router.post("/login", response_model=LoginResponse)
async def login(user_data: UserLogin, session: Session = Depends(get_session)):
    """Authenticate user and return JWT access token."""
    # Try to find user by username or email
    statement = select(User).where(
        (User.username == user_data.email) | (User.email == user_data.email)
    )
    user = session.exec(statement).first()

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    if not verify_password(user_data.password, user.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Create access token
    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.username},
        expires_delta=access_token_expires
    )

    # Store session
    session_expiry = datetime.now(timezone.utc) + access_token_expires
    user_session = UserSession(
        user_id=user.id,
        token=access_token,
        session_metadata='{"login_method": "password"}',
        expiry=session_expiry
    )
    session.add(user_session)
    session.commit()

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "username": user.username,
            "email": user.email
        }
    }


@router.get("/me", response_model=UserResponse)
async def get_current_user_info(current_user: User = Depends(get_current_user)):
    """Get current authenticated user information."""
    return current_user