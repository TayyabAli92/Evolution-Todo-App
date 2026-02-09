from sqlmodel import SQLModel

# Base class for all models - SQLModel uses its own metadata registry
# Models inheriting from SQLModel with table=True will be registered automatically
Base = SQLModel

# Alternative for async operations if needed
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import declarative_base
AsyncBase = declarative_base()