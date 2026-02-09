from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    """
    Application settings loaded from environment variables.
    """
    # Database
    DATABASE_URL: str

    # JWT
    SECRET_KEY: str
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30

    # Additional variables (to match .env file)
    BETTER_AUTH_SECRET: Optional[str] = None
    BETTER_AUTH_BASE_URL: Optional[str] = None
    BETTER_AUTH_PUBLIC_URL: Optional[str] = None
    NEXT_PUBLIC_API_BASE_URL: Optional[str] = None
    BACKEND_API_URL: Optional[str] = None

    class Config:
        env_file = ".env"
        case_sensitive = True


settings = Settings()