import { Todo, TodoCreate, TodoUpdate } from '../types';

// Type representing the structure returned by the backend API
interface BackendTodo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: 'High' | 'Medium' | 'Low'; // Capitalized to match backend
  due_date?: string;
  category_id?: string;
  user_id: string;
  created_at: string;
  updated_at: string;
}

/**
 * Transform backend Todo response to frontend Todo interface
 * Adds the 'status' property based on 'completed' value
 */
export const transformBackendTodoToFrontend = (backendTodo: BackendTodo): Todo => {
  return {
    ...backendTodo,
    is_completed: backendTodo.completed,
    status: backendTodo.completed ? 'completed' : 'pending'
  };
};

/**
 * Transform an array of backend Todo responses to frontend Todo interfaces
 */
export const transformBackendTodosToFrontend = (backendTodos: BackendTodo[]): Todo[] => {
  return backendTodos.map(transformBackendTodoToFrontend);
};

/**
 * Transform frontend TodoCreate to backend expected format
 */
export const transformFrontendTodoCreateToBackend = (frontendTodo: TodoCreate): Omit<BackendTodo, 'id' | 'user_id' | 'created_at' | 'updated_at'> => {
  // Use the provided status to determine completed, or fall back to existing is_completed
  const isCompleted = frontendTodo.status === 'completed' || frontendTodo.is_completed;

  return {
    title: frontendTodo.title,
    description: frontendTodo.description,
    completed: Boolean(isCompleted),
    priority: frontendTodo.priority || 'Medium', // Default to capitalized Medium
    due_date: frontendTodo.due_date,
    // Note: category_id is not supported by backend Task model
  };
};

/**
 * Transform frontend TodoUpdate to backend expected format
 */
export const transformFrontendTodoUpdateToBackend = (frontendTodo: TodoUpdate): Partial<Omit<BackendTodo, 'id' | 'user_id' | 'created_at' | 'updated_at'>> => {
  // Use the provided status to determine completed, or fall back to existing is_completed
  const isCompleted = frontendTodo.status === 'completed' || frontendTodo.is_completed;

  const updateData: any = {};

  if (frontendTodo.title !== undefined) updateData.title = frontendTodo.title;
  if (frontendTodo.description !== undefined) updateData.description = frontendTodo.description;
  if (isCompleted !== undefined) updateData.completed = Boolean(isCompleted);
  if (frontendTodo.priority !== undefined) updateData.priority = frontendTodo.priority;
  if (frontendTodo.due_date !== undefined) updateData.due_date = frontendTodo.due_date;
  // Note: category_id is not supported by backend Task model, so we don't send it

  return updateData;
};

/**
 * Get status from a Todo object (handles both backend and frontend formats)
 */
export const getStatusFromTodo = (todo: Partial<Todo>): 'pending' | 'in_progress' | 'completed' => {
  // If the todo already has a status property, use it
  if (todo.status) {
    return todo.status;
  }

  // Otherwise, derive from is_completed
  if (typeof todo.is_completed === 'boolean') {
    return todo.is_completed ? 'completed' : 'pending';
  }

  // Default to pending if neither property is available
  return 'pending';
};