from sqlmodel import SQLModel, create_engine, Session
from app.config import settings
from typing import Generator


# Optimized engine configuration for better performance
engine = create_engine(
    settings.DATABASE_URL,
    echo=False,  # Disable SQL logging for performance
    pool_pre_ping=True,  # Verify connections before using
    pool_size=10,  # Increased from 5
    max_overflow=20,  # Increased from 10
    pool_recycle=3600,  # Recycle connections after 1 hour
    connect_args={
        "connect_timeout": 10  # 10 second connection timeout
        # Note: statement_timeout not supported by Neon pooled connections
    }
)


def init_db():
    """Initialize database by creating all tables."""
    SQLModel.metadata.create_all(engine)
    print("Database tables created successfully!")


def get_session() -> Generator[Session, None, None]:
    """Dependency to get database session."""
    with Session(engine) as session:
        yield session