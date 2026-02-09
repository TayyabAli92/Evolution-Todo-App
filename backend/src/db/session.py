from sqlalchemy.ext.asyncio import AsyncSession
from .engine import AsyncSessionLocal


async def get_db() -> AsyncSession:
    """
    Dependency to get DB session
    """
    async with AsyncSessionLocal() as session:
        yield session