import os
import sys
import logging

# Set up logging to see what's happening
logging.basicConfig(level=logging.DEBUG)
logger = logging.getLogger(__name__)

# Add the backend directory to the path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

# Set database to SQLite for debugging
os.environ['DATABASE_URL'] = 'sqlite:///./todo_app_local.db'

print("Attempting to import the application...")
try:
    from src.main import app
    print("Successfully imported the application")
except ImportError as e:
    print(f"Import error: {e}")
    import traceback
    traceback.print_exc()
    sys.exit(1)
except Exception as e:
    print(f"General error during import: {e}")
    import traceback
    traceback.print_exc()
    sys.exit(1)

print("Attempting to start the server...")
try:
    import uvicorn
    print("Starting Uvicorn server on http://127.0.0.1:8000")
    uvicorn.run(
        "src.main:app",
        host="127.0.0.1",
        port=8000,
        reload=True,
        reload_dirs=["src"],
        log_level="info"
    )
except Exception as e:
    print(f"Error starting server: {e}")
    import traceback
    traceback.print_exc()
    sys.exit(1)