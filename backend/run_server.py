from main import app
import uvicorn

if __name__ == "__main__":
    print("Starting Evolution Todo App backend server...")
    print("Server will be available at http://0.0.0.0:8000")
    print("Press Ctrl+C to stop the server")

    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=False,  # Setting reload=False to avoid potential issues in certain environments
        log_level="info"
    )