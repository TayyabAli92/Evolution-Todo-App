"""Script to initialize the database with tables."""
from sqlmodel import SQLModel
import os
from dotenv import load_dotenv
from db.session import create_db_and_tables

# Load environment variables
load_dotenv()


def create_tables():
    """Create all tables in the database."""
    print("Creating database tables...")

    # Use the existing function from db.session
    create_db_and_tables()

    print("Database tables created successfully!")


if __name__ == "__main__":
    create_tables()