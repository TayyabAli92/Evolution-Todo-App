#!/usr/bin/env python3
"""
Script to start the backend server with proper configuration
"""

import uvicorn
import os
import sys
from src.core.config import settings
from src.db.database import create_db_and_tables
import logging

def main():
    print("Starting Todo App backend server...")
    print(f"Project: {settings.PROJECT_NAME}")
    print(f"Version: {settings.VERSION}")
    print(f"Database: {settings.DATABASE_URL}")

    # Initialize database tables
    try:
        print("Initializing database tables...")
        create_db_and_tables()
        print("Database tables created successfully!")
    except Exception as e:
        print(f"Error initializing database: {e}")
        print("Continuing without database initialization...")

    # Start the server
    print("Starting server on http://0.0.0.0:8000")
    uvicorn.run(
        "src.main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,  # Enable auto-reload for development
        reload_dirs=["src"],
        log_level="info",
        workers=1  # Use single worker for development
    )

if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print("\nServer stopped by user.")
        sys.exit(0)
    except Exception as e:
        print(f"Failed to start server: {e}")
        sys.exit(1)