from fastapi import APIRouter
from .health import router as health_router
from .auth import router as auth_router
from .todos import router as todos_router
from .tasks import router as tasks_router
from .categories import router as categories_router
from .context import router as context_router


api_router = APIRouter(prefix="/api/v1")


# Mount all routers
api_router.include_router(health_router)
api_router.include_router(auth_router)  # Add authentication routes
api_router.include_router(todos_router)  # Add todos routes
api_router.include_router(tasks_router)  # Add tasks routes
api_router.include_router(categories_router)  # Add categories routes
api_router.include_router(context_router)  # Add context routes