// User-related types
export interface User {
  id: string; // UUID from backend
  email: string;
  first_name?: string;
  last_name?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserRegistration {
  email: string;
  first_name?: string;
  last_name?: string;
  username?: string;
  password: string;
  confirmPassword: string;
}

export interface UserLogin {
  email: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  refresh_token?: string;
  user: User;
}

// Task-related types (updated to match new API structure)
export interface Task {
  id: number; // Integer ID from backend task_new model
  title: string;
  description?: string;
  completed: boolean; // Matches backend task_new model
  priority: 'High' | 'Medium' | 'Low'; // Capitalized to match backend enum
  due_date?: string;
  owner_id: number; // Matches backend task_new model
  created_at: string;
  updated_at: string;
}

export interface TaskCreate {
  title: string;
  description?: string;
  completed?: boolean; // Matches backend task_new model
  priority?: 'High' | 'Medium' | 'Low'; // Capitalized to match backend enum
  due_date?: string;
}

export interface TaskUpdate {
  title?: string;
  description?: string;
  completed?: boolean; // Matches backend task_new model
  priority?: 'High' | 'Medium' | 'Low'; // Capitalized to match backend enum
  due_date?: string;
}

// Category-related types
export interface Category {
  id: string;
  name: string;
  color?: string;
  user_id: string;
  created_at: string;
  updated_at: string;
}

export interface CategoryCreate {
  name: string;
  color?: string;
}

// API response types
export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

// Error type
export interface ApiError {
  detail: string;
  error_code?: string;
}

// Todo-related types (to match legacy naming)
export interface Todo {
  id: string; // UUID from backend
  title: string;
  description?: string;
  is_completed: boolean; // Matches backend TodoItem model
  status: 'pending' | 'in_progress' | 'completed'; // Derived from is_completed for UI
  priority: 'High' | 'Medium' | 'Low'; // Capitalized to match backend enum
  due_date?: string;
  category_id?: string; // Added for category association
  user_id: string; // Matches backend TodoItem model
  created_at: string;
  updated_at: string;
}

export interface TodoCreate {
  title: string;
  description?: string;
  is_completed?: boolean; // Matches backend TodoItem model
  status?: 'pending' | 'in_progress' | 'completed'; // Derived from is_completed for UI
  priority?: 'High' | 'Medium' | 'Low'; // Capitalized to match backend enum
  due_date?: string;
  category_id?: string; // Added for category association
}

export interface TodoUpdate {
  title?: string;
  description?: string;
  is_completed?: boolean; // Matches backend TodoItem model
  status?: 'pending' | 'in_progress' | 'completed'; // Derived from is_completed for UI
  priority?: 'High' | 'Medium' | 'Low'; // Capitalized to match backend enum
  due_date?: string;
  category_id?: string; // Added for category association
}