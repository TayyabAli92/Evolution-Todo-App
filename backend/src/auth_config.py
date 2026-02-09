"""
Better Auth configuration for the Hackathon Todo application.
This file sets up the authentication system with JWT support.
"""
from better_auth import BaseUser, better_auth
from better_auth.oauth import google, github
from better_auth.types import BetterAuthOptions
from .core.config import settings


# Define custom user model if needed
class User(BaseUser):
    # Additional fields can be added here if needed
    pass


# Configure the auth instance with settings
auth = better_auth(
    secret=settings.JWT_SECRET,
    # Use the database URL from settings
    database_url=settings.DATABASE_URL or "sqlite:///./test.db",
    # Add JWT support
    jwt_secret=settings.JWT_SECRET,
    # Add OAuth providers if needed
    # oauth_providers=[google(), github()]
)

# Export for use in other modules
__all__ = ["auth", "User"]