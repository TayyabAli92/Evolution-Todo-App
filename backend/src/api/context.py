from fastapi import APIRouter, Depends, HTTPException, status
from typing import Dict, Any, Optional
from uuid import UUID
import logging
from ..services.context_service import get_context_service, Context7MCPService
from ..middleware.auth import get_current_user
from ..models.user import User

# Setup logging
logger = logging.getLogger(__name__)

router = APIRouter(prefix="/context", tags=["Context"])

@router.post("/state/{key}")
async def put_state(
    key: str,
    value: Dict[str, Any],
    context_service: Context7MCPService = Depends(get_context_service),
    current_user: User = Depends(get_current_user)
):
    """
    Store state in the Context7 MCP coordination layer
    """
    try:
        state = await context_service.put_state(key, value)
        return {
            "key": state.key,
            "value": state.value,
            "timestamp": state.timestamp.isoformat(),
            "version": state.version
        }
    except Exception as e:
        logger.error(f"Error putting state: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error storing state: {str(e)}"
        )


@router.get("/state/{key}")
async def get_state(
    key: str,
    context_service: Context7MCPService = Depends(get_context_service),
    current_user: User = Depends(get_current_user)
) -> Dict[str, Any]:
    """
    Retrieve state from the Context7 MCP coordination layer
    """
    try:
        state = await context_service.get_state(key)
        if not state:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="State not found"
            )

        return {
            "key": state.key,
            "value": state.value,
            "timestamp": state.timestamp.isoformat(),
            "version": state.version
        }
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error getting state: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error retrieving state: {str(e)}"
        )


@router.put("/state/{key}")
async def update_state(
    key: str,
    value: Dict[str, Any],
    context_service: Context7MCPService = Depends(get_context_service),
    current_user: User = Depends(get_current_user)
):
    """
    Update existing state in the Context7 MCP coordination layer
    """
    try:
        state = await context_service.update_state(key, value)
        if not state:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="State not found"
            )

        return {
            "key": state.key,
            "value": state.value,
            "timestamp": state.timestamp.isoformat(),
            "version": state.version
        }
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating state: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error updating state: {str(e)}"
        )


@router.delete("/state/{key}")
async def delete_state(
    key: str,
    context_service: Context7MCPService = Depends(get_context_service),
    current_user: User = Depends(get_current_user)
) -> Dict[str, bool]:
    """
    Remove state from the Context7 MCP coordination layer
    """
    try:
        success = await context_service.delete_state(key)
        if not success:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="State not found"
            )

        return {"deleted": True}
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error deleting state: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error deleting state: {str(e)}"
        )


@router.get("/states")
async def get_all_states(
    context_service: Context7MCPService = Depends(get_context_service),
    current_user: User = Depends(get_current_user)
) -> Dict[str, Any]:
    """
    Get all stored states from the Context7 MCP coordination layer
    """
    try:
        all_states = await context_service.get_all_states()
        result = {}
        for key, state in all_states.items():
            result[key] = {
                "key": state.key,
                "value": state.value,
                "timestamp": state.timestamp.isoformat(),
                "version": state.version
            }
        return result
    except Exception as e:
        logger.error(f"Error getting all states: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error retrieving states: {str(e)}"
        )