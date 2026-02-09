from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database.database import init_db
from app.routes import auth, tasks

app = FastAPI(title="Todo App API", version="1.0.0")

# Configure CORS to allow localhost:3000
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include auth routes under /api/v1 prefix
app.include_router(auth.router, prefix="/api/v1", tags=["auth"])

# Include tasks routes under /api/v1 prefix
app.include_router(tasks.router, prefix="/api/v1", tags=["tasks"])

@app.on_event("startup")
def startup_event():
    """Initialize database tables on startup"""
    init_db()

@app.get("/health")
def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "todo-api"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)