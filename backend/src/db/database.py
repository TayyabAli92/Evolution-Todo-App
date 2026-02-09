from sqlmodel import create_engine, Session
from sqlalchemy.pool import QueuePool
import os
from urllib.parse import urlparse

# Import models to register them with SQLModel metadata
from ..models.user import User  # noqa: F401
from ..models.todo_item import TodoItem  # noqa: F401
from ..models.category import Category  # noqa: F401
from ..models.todo import Todo  # noqa: F401

# Get database URL from environment
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./todo_app_local.db")

# Configure connection based on database type
if DATABASE_URL.startswith("postgresql://") or DATABASE_URL.startswith("postgresql+psycopg://"):
    # For NeonDB/PostgreSQL, configure connection pooling
    engine = create_engine(
        DATABASE_URL,
        echo=False,  # Set to False in production
        pool_size=10,
        max_overflow=20,
        pool_pre_ping=True,
        pool_recycle=300,
    )
elif DATABASE_URL.startswith("sqlite"):
    # Fallback for SQLite during development
    connect_args = {"check_same_thread": False}
    engine = create_engine(DATABASE_URL, echo=False, connect_args=connect_args)
else:
    # Default to SQLite during development
    connect_args = {"check_same_thread": False}
    engine = create_engine("sqlite:///./todo_app.db", echo=False, connect_args=connect_args)

def get_session():
    with Session(engine) as session:
        yield session

# Create all tables
def create_db_and_tables():
    from sqlmodel import SQLModel
    SQLModel.metadata.create_all(bind=engine)