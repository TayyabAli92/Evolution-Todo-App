from pydantic_settings import BaseSettings
from typing import Optional
from pydantic import ConfigDict


class Settings(BaseSettings):
    # Database settings
    DATABASE_URL: Optional[str] = "postgresql://user:password@localhost/hackathon_todo_dev"
    NEON_DATABASE_URL: Optional[str] = None

    # Auth settings
    JWT_SECRET: str = "09d25e094faa6ca2556c818166b7a9563b93f7099f6f0f4caa6cf63b88e8d3e7"
    JWT_ALGORITHM: str = "HS256"
    JWT_ACCESS_TOKEN_EXPIRE_MINUTES: int = 30

    # Legacy settings for compatibility
    SECRET_KEY: Optional[str] = None
    ALGORITHM: Optional[str] = None
    ACCESS_TOKEN_EXPIRE_MINUTES: Optional[int] = None

    # App settings
    API_V1_STR: str = "/api/v1"
    PROJECT_NAME: str = "Hackathon Todo API"
    VERSION: str = "2.3"

    model_config = ConfigDict(env_file=".env")

    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        # Set legacy values from new values if not provided
        if self.SECRET_KEY is None:
            self.SECRET_KEY = self.JWT_SECRET
        if self.ALGORITHM is None:
            self.ALGORITHM = self.JWT_ALGORITHM
        if self.ACCESS_TOKEN_EXPIRE_MINUTES is None:
            self.ACCESS_TOKEN_EXPIRE_MINUTES = self.JWT_ACCESS_TOKEN_EXPIRE_MINUTES


settings = Settings()