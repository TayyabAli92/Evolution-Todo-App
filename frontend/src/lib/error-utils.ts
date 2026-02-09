/**
 * Utility functions for handling errors safely
 */

/**
 * Safely extracts a string error message from any error type
 * Prevents "[object Object]" from being displayed in the UI
 */
export function getErrorMessage(error: unknown): string {
  // If it's already a string, return it
  if (typeof error === 'string') {
    return error;
  }

  // If it's an Error object, extract the message
  if (error instanceof Error) {
    return error.message;
  }

  // If it's an object with a message property
  if (error && typeof error === 'object') {
    if ('message' in error && typeof error.message === 'string') {
      return error.message;
    }
    if ('detail' in error && typeof error.detail === 'string') {
      return error.detail;
    }
    if ('error' in error && typeof error.error === 'string') {
      return error.error;
    }
  }

  // Fallback for unknown error types
  return 'An unexpected error occurred';
}

/**
 * Ensures an error is thrown as an Error object with a proper message
 */
export function ensureError(error: unknown): Error {
  if (error instanceof Error) {
    return error;
  }

  const message = getErrorMessage(error);
  return new Error(message);
}
