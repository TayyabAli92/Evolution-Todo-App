"""
Context7 MCP Integration Service
Provides state coordination and memory management functionality for the application
"""
import asyncio
import json
from typing import Dict, Any, Optional
from dataclasses import dataclass
from datetime import datetime


@dataclass
class CoordinationState:
    """Represents a coordinated state between components"""
    key: str
    value: Any
    timestamp: datetime
    version: int = 1


class Context7MCPService:
    """
    Service class for Context7 MCP integration
    Handles state coordination, memory management, and cross-component communication
    """

    def __init__(self):
        # In-memory store for demo purposes
        # In production, this would connect to the actual Context7 MCP
        self._memory_store: Dict[str, CoordinationState] = {}
        self._event_listeners = []

    async def put_state(self, key: str, value: Any) -> CoordinationState:
        """
        Store state in the coordination layer

        Args:
            key: Unique identifier for the state
            value: Value to store

        Returns:
            CoordinationState with metadata
        """
        timestamp = datetime.now()
        version = 1

        # If key exists, increment version
        if key in self._memory_store:
            existing_state = self._memory_store[key]
            version = existing_state.version + 1

        state = CoordinationState(
            key=key,
            value=value,
            timestamp=timestamp,
            version=version
        )

        self._memory_store[key] = state

        # Notify listeners of state change
        await self._notify_listeners(key, value, "put")

        return state

    async def get_state(self, key: str) -> Optional[CoordinationState]:
        """
        Retrieve state from the coordination layer

        Args:
            key: Unique identifier for the state

        Returns:
            CoordinationState if found, None otherwise
        """
        return self._memory_store.get(key)

    async def delete_state(self, key: str) -> bool:
        """
        Remove state from the coordination layer

        Args:
            key: Unique identifier for the state

        Returns:
            True if state was deleted, False if not found
        """
        if key in self._memory_store:
            del self._memory_store[key]
            await self._notify_listeners(key, None, "delete")
            return True
        return False

    async def update_state(self, key: str, value: Any) -> Optional[CoordinationState]:
        """
        Update existing state in the coordination layer

        Args:
            key: Unique identifier for the state
            value: New value to store

        Returns:
            Updated CoordinationState if key existed, None otherwise
        """
        if key in self._memory_store:
            timestamp = datetime.now()
            existing_state = self._memory_store[key]

            updated_state = CoordinationState(
                key=key,
                value=value,
                timestamp=timestamp,
                version=existing_state.version + 1
            )

            self._memory_store[key] = updated_state
            await self._notify_listeners(key, value, "update")

            return updated_state
        return None

    async def subscribe_to_changes(self, key_pattern: str, callback):
        """
        Subscribe to state changes matching a key pattern

        Args:
            key_pattern: Pattern to match keys (supports simple wildcards)
            callback: Async function to call when matching state changes
        """
        self._event_listeners.append({
            'pattern': key_pattern,
            'callback': callback
        })

    async def _notify_listeners(self, key: str, value: Any, event_type: str):
        """
        Notify registered listeners of state changes

        Args:
            key: The key that changed
            value: The new value
            event_type: Type of event (put, update, delete)
        """
        for listener in self._event_listeners:
            if self._match_pattern(key, listener['pattern']):
                try:
                    await listener['callback'](key, value, event_type)
                except Exception as e:
                    print(f"Error in event callback: {e}")

    def _match_pattern(self, key: str, pattern: str) -> bool:
        """
        Simple pattern matching (supports '*' wildcard)

        Args:
            key: The actual key
            pattern: Pattern to match against

        Returns:
            True if key matches pattern, False otherwise
        """
        if pattern == "*" or pattern == key:
            return True

        if "*" in pattern:
            # Simple wildcard matching
            pattern_parts = pattern.split("*")
            if len(pattern_parts) == 2:
                prefix, suffix = pattern_parts
                return key.startswith(prefix) and key.endswith(suffix)

        return False

    async def get_all_states(self) -> Dict[str, CoordinationState]:
        """
        Get all stored states

        Returns:
            Dictionary of all states keyed by their identifier
        """
        return self._memory_store.copy()

    async def clear_all_states(self):
        """Clear all stored states"""
        self._memory_store.clear()


# Global instance for the service
context_service = Context7MCPService()


async def get_context_service() -> Context7MCPService:
    """
    Dependency to get the Context7 MCP service

    Returns:
        Context7MCPService instance
    """
    return context_service