from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from app.database.database import init_db
from app.routes import auth, tasks
import json

app = FastAPI(title="Todo App API", version="1.0.0")

# Configure CORS to allow localhost:3000
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["*"],
)

# Add middleware to normalize priority field before validation
@app.middleware("http")
async def normalize_priority_middleware(request: Request, call_next):
    if request.method in ["POST", "PUT", "PATCH"] and "/tasks" in str(request.url):
        try:
            body = await request.body()
            if body:
                body_str = body.decode('utf-8')
                body_json = json.loads(body_str)

                # Normalize priority if present
                if 'priority' in body_json and body_json['priority'] is not None:
                    if isinstance(body_json['priority'], str):
                        body_json['priority'] = body_json['priority'].capitalize()

                # Replace the request body with normalized version
                modified_body = json.dumps(body_json).encode('utf-8')

                async def receive():
                    return {"type": "http.request", "body": modified_body}

                request._receive = receive
        except Exception as e:
            print(f"[MIDDLEWARE ERROR] {str(e)}")

    response = await call_next(request)
    return response

# Add middleware to log all requests
@app.middleware("http")
async def log_requests(request: Request, call_next):
    if request.method == "POST" and "/tasks" in str(request.url):
        try:
            # Read and store the body
            body = await request.body()
            body_str = body.decode('utf-8')
            print(f"\n{'='*80}")
            print(f"[REQUEST] POST {request.url.path}")
            print(f"[REQUEST] Body: {body_str}")
            print(f"{'='*80}\n")

            # Create a new request with the body so it can be read again
            async def receive():
                return {"type": "http.request", "body": body}

            request._receive = receive
        except Exception as e:
            print(f"[REQUEST ERROR] {str(e)}")

    response = await call_next(request)
    return response

# Add validation error handler to see what's failing
@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    print(f"\n{'='*80}")
    print(f"[VALIDATION ERROR] Path: {request.url.path}")
    print(f"[VALIDATION ERROR] Method: {request.method}")
    print(f"[VALIDATION ERROR] Errors: {json.dumps(exc.errors(), indent=2)}")
    try:
        body = await request.body()
        print(f"[VALIDATION ERROR] Body: {body.decode('utf-8')}")
    except:
        print(f"[VALIDATION ERROR] Body: Could not read body")
    print(f"{'='*80}\n")
    return JSONResponse(
        status_code=422,
        content={"detail": exc.errors()}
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