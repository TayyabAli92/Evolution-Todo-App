import os
from pydantic_settings import BaseSettings
from typing import Optional
from pydantic import ConfigDict

class Settings(BaseSettings):
    # Database settings
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./todo_app.db")

    # JWT settings
    SECRET_KEY: str = os.getenv("SECRET_KEY", "your-default-secret-key-change-in-production")
    ALGORITHM: str = os.getenv("ALGORITHM", "HS256")
    ACCESS_TOKEN_EXPIRE_MINUTES: int = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "30"))
    REFRESH_TOKEN_EXPIRE_DAYS: int = int(os.getenv("REFRESH_TOKEN_EXPIRE_DAYS", "7"))

    # Authentication settings
    JWT_SECRET: str = os.getenv("JWT_SECRET", "your-default-jwt-secret-change-in-production")
    BETTER_AUTH_SECRET: str = os.getenv("BETTER_AUTH_SECRET", "your-default-better-auth-secret-change-in-production")
    BETTER_AUTH_BASE_URL: str = os.getenv("BETTER_AUTH_BASE_URL", "http://localhost:8000")
    BETTER_AUTH_PUBLIC_URL: str = os.getenv("BETTER_AUTH_PUBLIC_URL", "http://localhost:8000")
    NEXT_PUBLIC_API_BASE_URL: str = os.getenv("NEXT_PUBLIC_API_BASE_URL", "http://localhost:8000")
    BACKEND_API_URL: str = os.getenv("BACKEND_API_URL", "http://localhost:8000")

    # Application settings
    DEBUG: bool = os.getenv("DEBUG", "False").lower() == "true"
    PROJECT_NAME: str = "Todo Application API"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api/v1"

    # CORS settings
    BACKEND_CORS_ORIGINS: str = os.getenv("BACKEND_CORS_ORIGINS", "http://localhost:3000,http://localhost:3001,http://localhost:8000,http://127.0.0.1:3000,http://127.0.0.1:3001,http://127.0.0.1:8000,https://localhost:3000,https://127.0.0.1:3000,http://localhost:8080,http://localhost:5173")

    model_config = ConfigDict(env_file=".env")

settings = Settings()