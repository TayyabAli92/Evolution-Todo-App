from fastapi import APIRouter
from fastapi import status
from typing import Dict


router = APIRouter()


@router.get("/health", status_code=status.HTTP_200_OK)
def health_check() -> Dict[str, str]:
    """
    Health endpoint - kept public for monitoring
    """
    return {"status": "healthy", "service": "hackathon-todo-api"}