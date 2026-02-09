from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine
from sqlalchemy.orm import sessionmaker
import logging


logger = logging.getLogger(__name__)


# Create async engine
# For development, we'll use SQLite
DATABASE_URL = "sqlite+aiosqlite:///./todo_app.db"

# Create async engine
engine = create_async_engine(
    DATABASE_URL,
    echo=False,  # Set to True for SQL debugging
    connect_args={"check_same_thread": False}  # Needed for SQLite
)


# Create async session maker
AsyncSessionLocal = sessionmaker(
    engine,
    class_=AsyncSession,
    expire_on_commit=False
)


async def get_db_session():
    """
    Dependency to get DB session
    """
    async with AsyncSessionLocal() as session:
        yield session


async def init_db():
    """
    Initialize the database connection
    """
    try:
        # Test connection
        async with engine.begin() as conn:
            logger.info("Database connection initialized successfully")
    except Exception as e:
        logger.error(f"Failed to initialize database connection: {e}")
        raise