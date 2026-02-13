import { User, UserRegistration, UserLogin, LoginResponse, Task, TaskCreate, TaskUpdate, Category, CategoryCreate, Todo, TodoCreate, TodoUpdate } from '../types';
import { transformBackendTodosToFrontend, transformBackendTodoToFrontend, transformFrontendTodoCreateToBackend, transformFrontendTodoUpdateToBackend } from './data-transformers';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://tayyab92-evaluation-todo-app-backend.hf.space';
console.log('API Client - Initialized with base URL:', API_BASE_URL);

// Create a base API client with common functionality
class ApiClient {
  private baseUrl: string;

  constructor() {
    this.baseUrl = API_BASE_URL;
  }

  // Public getter for baseUrl
  public getBaseUrl(): string {
    return this.baseUrl;
  }

  // Helper method to check if token is expired
  private isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Math.floor(Date.now() / 1000);
      return payload.exp < currentTime;
    } catch (error) {
      console.error('Error decoding token:', error);
      return true;
    }
  }

  // Helper method to refresh token
  private async refreshToken(): Promise<string | null> {
    // Check if we're in the browser environment before accessing localStorage
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
      return null;
    }

    try {
      const refreshToken = localStorage.getItem('refresh_token');
      if (!refreshToken) {
        return null;
      }

      // Call the backend refresh token endpoint
      const response = await this.fetchWithTimeout(`${this.baseUrl}/api/v1/auth/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${refreshToken}`
        }
      }, 10000);

      if (!response.ok) {
        // If refresh fails, clear stored tokens
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        return null;
      }

      const result = await response.json();

      // Store the new tokens
      if (result.access_token) {
        localStorage.setItem('access_token', result.access_token);
        // Optionally update refresh token if provided
        if (result.refresh_token) {
          localStorage.setItem('refresh_token', result.refresh_token);
        }
        return result.access_token;
      }

      return null;
    } catch (error) {
      console.error('Error refreshing token:', error);
      // If refresh fails, clear stored tokens
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      return null;
    }
  }

  // Helper method to create headers with optional auth token and auto-refresh
  private async getHeadersWithAuth(): Promise<HeadersInit> {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'X-Requested-With': 'XMLHttpRequest', // Helps with CORS
    };

    // Check if we're in the browser environment before accessing localStorage
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      let token = localStorage.getItem('access_token');

      if (token) {
        // Check if token is expired and refresh if needed
        if (this.isTokenExpired(token)) {
          token = await this.refreshToken();
          if (!token) {
            // If refresh failed, return headers without auth
            return headers;
          }
        }

        headers['Authorization'] = `Bearer ${token}`;
      }
    }

    return headers;
  }

  // Helper method to create headers with optional auth token
  private getHeaders(includeAuth = false): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'X-Requested-With': 'XMLHttpRequest', // Helps with CORS
    };

    if (includeAuth) {
      // Check if we're in the browser environment before accessing localStorage
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        const token = localStorage.getItem('access_token');
        if (token && !this.isTokenExpired(token)) {
          headers['Authorization'] = `Bearer ${token}`;
        }
      }
    }

    return headers;
  }

  // Helper method to create fetch requests with timeout
  public async fetchWithTimeout(input: RequestInfo, init?: RequestInit, timeout: number = 30000): Promise<Response> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => {
      // Only abort if the signal hasn't been aborted already
      if (!controller.signal.aborted) {
        controller.abort(new Error('Request timed out'));
      }
    }, timeout);

    try {
      // Ensure we're sending proper headers
      const requestConfig = {
        ...init,
        signal: controller.signal,
        // Remove credentials: 'include' to avoid CORS issues with some configurations
        // The auth token is passed via Authorization header instead
      };

      // Log the request for debugging
      console.log('API Client - Making request:', {
        url: input,
        config: {
          ...requestConfig,
          headers: requestConfig.headers,
        }
      });

      const response = await fetch(input, requestConfig);

      // Clear timeout after successful request
      clearTimeout(timeoutId);

      // Log response for debugging
      console.log('API Client - Received response:', {
        status: response.status,
        statusText: response.statusText,
        url: response.url,
        headers: [...response.headers.entries()],
      });

      return response;
    } catch (error) {
      // Clear timeout on error
      clearTimeout(timeoutId);
      console.error('API Client - Fetch error:', error);

      // Handle specific network errors with more informative messages
      if (error instanceof TypeError && error.message.includes('fetch')) {
        console.error(`Network error details: URL=${input}, Method=${init?.method || 'GET'}`);
        // Check if the backend is reachable by making a simple ping
        const backendUrl = this.baseUrl;
        try {
          const response = await fetch(`${backendUrl}/health`);
          if (!response.ok) {
            throw new Error(`Network error: Backend server is not responding. Please ensure the backend is running on ${backendUrl}.`);
          }
        } catch (pingError) {
          throw new Error(`Network error: Cannot connect to the backend server at ${backendUrl}. Please ensure the backend is running and accessible.`);
        }
        throw new Error('Network error: Failed to connect to the server. This could be due to CORS policy blocking the request, the backend server not running, or network connectivity issues.');
      }

      if (error instanceof Error && (error.name === 'AbortError' || (error.name === 'TypeError' && error.message.includes('signal is aborted')))) {
        throw new Error('Request timed out. Please check your internet connection and try again.');
      }

      if (error instanceof Error && error.name === 'TypeError' && error.message.includes('Failed to fetch')) {
        // This is the specific "Failed to fetch" error
        throw new Error(`Failed to fetch: Unable to connect to the server at ${input}. Verify that the backend service is running and accessible. If you're seeing CORS errors in the console, the backend may need to be configured to allow requests from your frontend origin.`);
      }

      throw error;
    }
  }

  // Helper method to handle API responses
  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      // Check if it's a 401 Unauthorized error - clear tokens if so
      if (response.status === 401) {
        // Clear stored tokens when receiving a 401 error
        if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
        }
      }

      let errorData: any;
      let responseClone = response.clone(); // Clone the response for potential reuse

      try {
        // Attempt to parse JSON response
        errorData = await response.json();

        // Handle case where response.json() returns an empty object or malformed data
        if (!errorData || (typeof errorData === 'object' && Object.keys(errorData).length === 0)) {
          console.warn('Received empty or malformed JSON error response');
          errorData = {
            detail: `HTTP error! status: ${response.status}`,
            message: `HTTP error! status: ${response.status}`,
            error: `Empty error response received with status ${response.status}`
          };
        }
      } catch (parseError) {
        // If JSON parsing fails, try to get text response or use default
        try {
          responseClone = response.clone(); // Re-clone for text reading
          const textResponse = await responseClone.text();
          console.warn('Non-JSON error response received:', textResponse || '(empty)');

          // If text response is empty or whitespace, use default error
          if (!textResponse || textResponse.trim().length === 0) {
            errorData = {
              detail: `HTTP error! status: ${response.status}`,
              message: `HTTP error! status: ${response.status}`,
              error: `Empty error response received with status ${response.status}`
            };
          } else {
            errorData = {
              detail: textResponse,
              message: textResponse,
              error: textResponse
            };
          }
        } catch (textError) {
          // If both JSON and text parsing fail, use default error
          errorData = {
            detail: `HTTP error! status: ${response.status}`,
            message: `HTTP error! status: ${response.status}`,
            error: `Failed to parse error response with status ${response.status}`
          };
        }
      }


      // Simplified error logging - check if object has any meaningful content
      if (errorData && typeof errorData === 'object') {
        // Check if the object has any meaningful properties (not just empty objects/arrays/strings)
        const hasMeaningfulData = Object.keys(errorData).some(key => {
          const value = errorData[key];
          if (value === null || value === undefined) return false;
          if (typeof value === 'string' && value.trim() === '') return false;
          if (typeof value === 'object' && value !== null) {
            if (Array.isArray(value)) return value.length > 0;
            // For nested objects, check if they have meaningful content
            return Object.keys(value).some(nestedKey => {
              const nestedValue = value[nestedKey];
              if (nestedValue === null || nestedValue === undefined) return false;
              if (typeof nestedValue === 'string' && nestedValue.trim() === '') return false;
              if (typeof nestedValue === 'object' && nestedValue !== null) {
                if (Array.isArray(nestedValue)) return nestedValue.length > 0;
                // For deeper nested objects, just check if they have any keys
                return Object.keys(nestedValue).length > 0;
              }
              return true;
            });
          }
          return true;
        });

        if (hasMeaningfulData) {
          console.error('API Client - Handle response error:', errorData);
        } else {
          const errorMsg = `HTTP error! status: ${response.status} (no meaningful error details)`;
          console.error('API Client - Handle response error:', errorMsg);
        }
      } else if (errorData && typeof errorData === 'string' && errorData.trim() !== '') {
        // Log string error data if it's not empty
        console.error('API Client - Handle response error:', errorData);
      } else {
        const errorMsg = `HTTP error! status: ${response.status} (no error details available)`;
        console.error('API Client - Handle response error:', errorMsg);

        // Update errorData to include the status info
        errorData = {
          detail: errorMsg,
          message: errorMsg,
          error: errorMsg
        };
      }

      // Format error message for better debugging
      let errorMessage = `HTTP error! status: ${response.status}`;

      if (typeof errorData === 'object' && errorData) {
        if (errorData.message) {
          errorMessage = errorData.message;
        } else if (errorData.detail) {
          errorMessage = errorData.detail;
        } else if (errorData.error) {
          // Safely extract error message to avoid logging objects
          if (typeof errorData.error === 'string') {
            errorMessage = errorData.error;
          } else if (typeof errorData.error === 'object' && errorData.error) {
            // Extract from nested object safely
            errorMessage = errorData.error?.message || errorData.error?.detail || `HTTP error! status: ${response.status}`;
          } else {
            errorMessage = `HTTP error! status: ${response.status}`;
          }
        } else {
          // If no specific fields, use status as message
          errorMessage = `HTTP error! status: ${response.status}`;
        }
      } else if (typeof errorData === 'string' && errorData) {
        errorMessage = errorData;
      }

      throw new Error(errorMessage);
    }

    // For successful responses, also handle potential JSON parsing errors
    try {
      const responseClone = response.clone();
      return await responseClone.json();
    } catch (error) {
      console.error('API Client - Error parsing successful response JSON:', error);
      throw new Error('Failed to parse response data from server');
    }
  }

  // Authentication methods
  async register(userData: UserRegistration): Promise<any> {
    console.log('API Client - Register request:', {
      url: `${this.baseUrl}/api/v1/auth/register`,
      headers: this.getHeaders(),
      userData: {
        ...userData,
        password: userData.password ? '[HIDDEN]' : undefined
      }
    });

    try {
      const response = await this.fetchWithTimeout(`${this.baseUrl}/api/v1/auth/register`, {
        method: 'POST',
        headers: {
          ...this.getHeaders(),
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: (userData.username && userData.username.trim() !== '')
            ? userData.username.trim()
            : (userData.email && userData.email.includes('@'))
              ? (userData.email.split('@')[0].trim() || 'user') // Fallback to 'user' if split produces empty string
              : 'user_' + Date.now(), // Fallback with timestamp if email doesn't contain @
          email: userData.email,
          first_name: userData.first_name || null, // Send null instead of empty string for optional fields
          last_name: userData.last_name || null,  // Send null instead of empty string for optional fields
          password: userData.password,
          confirmPassword: userData.confirmPassword
        }),
      }, 10000); // 10 second timeout

      console.log('API Client - Register response status:', response.status);
      console.log('API Client - Register response headers:', [...response.headers.entries()]);

      const result = await this.handleResponse<any>(response);

      // Store the tokens in localStorage after successful registration
      // The backend returns 'token' field, but we'll store it as 'access_token' for consistency
      // Check if we're in the browser environment before accessing localStorage
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        const accessToken = result.token || result.access_token;
        if (accessToken) {
          localStorage.setItem('access_token', accessToken);
        }

        if (result.refresh_token) {
          localStorage.setItem('refresh_token', result.refresh_token);
        }
      }

      return result;
    } catch (error) {
      console.error('API Client - Register network error:', error);
      if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new Error('Network error: Failed to connect to the server. Please check your internet connection and try again.');
      }
      throw error;
    }
  }

  async login(credentials: UserLogin): Promise<any> {
    console.log('API Client - Login request:', {
      url: `${this.baseUrl}/api/v1/auth/login`,
      headers: this.getHeaders(),
      credentials: {
        email: credentials.email,
        password: credentials.password ? '[HIDDEN]' : undefined
      }
    });

    try {
      const response = await this.fetchWithTimeout(`${this.baseUrl}/api/v1/auth/login`, {
        method: 'POST',
        headers: {
          ...this.getHeaders(),
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      }, 10000); // 10 second timeout

      console.log('API Client - Login response status:', response.status);
      console.log('API Client - Login response headers:', [...response.headers.entries()]);

      const result = await this.handleResponse<any>(response);

      // Store the token in localStorage
      // Check if we're in the browser environment before accessing localStorage
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        // The backend returns 'token' field, but we'll store it as 'access_token' for consistency
        const accessToken = result.token || result.access_token;
        if (accessToken) {
          localStorage.setItem('access_token', accessToken);
        }

        // Also store refresh token if available
        if (result.refresh_token) {
          localStorage.setItem('refresh_token', result.refresh_token);
        }
      }

      return result;
    } catch (error) {
      console.error('API Client - Login network error:', error);
      if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new Error('Network error: Failed to connect to the server. Please check your internet connection and try again.');
      }
      throw error;
    }
  }

  async logout(): Promise<void> {
    try {
      // Call the backend logout endpoint (if available)
      await this.fetchWithTimeout(`${this.baseUrl}/api/v1/auth/logout`, {
        method: 'POST',
        headers: await this.getHeadersWithAuth(),
      }, 5000); // 5 second timeout
    } catch (error) {
      console.warn('Logout API call failed, continuing with local cleanup:', error);
      // Continue with local cleanup even if API call fails
    } finally {
      // Clear the stored tokens
      // Check if we're in the browser environment before accessing localStorage
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
      }
    }
  }

  async getCurrentUser(): Promise<User> {
    const response = await this.fetchWithTimeout(`${this.baseUrl}/api/v1/auth/me`, {
      method: 'GET',
      headers: await this.getHeadersWithAuth(),
    }, 10000); // 10 second timeout
    return this.handleResponse<User>(response);
  }


  // Category methods
  async getCategories(): Promise<Category[]> {
    const response = await this.fetchWithTimeout(`${this.baseUrl}/api/v1/categories`, {
      method: 'GET',
      headers: await this.getHeadersWithAuth(),
    }, 10000); // 10 second timeout
    return this.handleResponse<Category[]>(response);
  }

  async createCategory(categoryData: CategoryCreate): Promise<Category> {
    const response = await this.fetchWithTimeout(`${this.baseUrl}/api/v1/categories`, {
      method: 'POST',
      headers: await this.getHeadersWithAuth(),
      body: JSON.stringify(categoryData),
    }, 10000); // 10 second timeout
    return this.handleResponse<Category>(response);
  }

  async updateCategory(id: string, categoryData: Partial<CategoryCreate>): Promise<Category> {
    const response = await this.fetchWithTimeout(`${this.baseUrl}/api/v1/categories/${id}`, {
      method: 'PUT',
      headers: await this.getHeadersWithAuth(),
      body: JSON.stringify(categoryData),
    }, 10000); // 10 second timeout
    return this.handleResponse<Category>(response);
  }

  async deleteCategory(id: string): Promise<void> {
    const response = await this.fetchWithTimeout(`${this.baseUrl}/api/v1/categories/${id}`, {
      method: 'DELETE',
      headers: await this.getHeadersWithAuth(),
    }, 10000); // 10 second timeout
    await this.handleResponse<null>(response);
  }

  // Todo Item methods (for our TodoItem model)
  async getTodoItems(skip: number = 0, limit: number = 100): Promise<Task[]> {
    const params = new URLSearchParams();
    params.append('skip', skip.toString());
    params.append('limit', limit.toString());

    const queryString = params.toString();
    const url = `${this.baseUrl}/api/v1/tasks${queryString ? `?${queryString}` : ''}`;

    const response = await this.fetchWithTimeout(url, {
      method: 'GET',
      headers: await this.getHeadersWithAuth(),
    }, 30000); // 30 second timeout
    return this.handleResponse<Task[]>(response);
  }

  async createTodoItem(todoItemData: TaskCreate): Promise<Task> {
    console.log('[API] Creating task with data:', JSON.stringify(todoItemData, null, 2));
    const response = await this.fetchWithTimeout(`${this.baseUrl}/api/v1/tasks`, {
      method: 'POST',
      headers: await this.getHeadersWithAuth(),
      body: JSON.stringify(todoItemData),
    }, 30000); // 30 second timeout
    console.log('[API] Create task response status:', response.status);
    return this.handleResponse<Task>(response);
  }

  async updateTodoItem(id: string, todoItemData: TaskUpdate): Promise<Task> {
    const response = await this.fetchWithTimeout(`${this.baseUrl}/api/v1/tasks/${id}`, {
      method: 'PUT',
      headers: await this.getHeadersWithAuth(),
      body: JSON.stringify(todoItemData),
    }, 30000); // 30 second timeout
    return this.handleResponse<Task>(response);
  }

  async deleteTodoItem(id: string): Promise<void> {
    const response = await this.fetchWithTimeout(`${this.baseUrl}/api/v1/tasks/${id}`, {
      method: 'DELETE',
      headers: await this.getHeadersWithAuth(),
    }, 30000); // 30 second timeout
    await this.handleResponse<null>(response);
  }

  async getTodoItemById(id: string): Promise<Task> {
    const response = await this.fetchWithTimeout(`${this.baseUrl}/api/v1/tasks/${id}`, {
      method: 'GET',
      headers: await this.getHeadersWithAuth(),
    }, 30000); // 30 second timeout
    return this.handleResponse<Task>(response);
  }

  async markTodoItemComplete(id: string, isCompleted: boolean = true): Promise<Task> {
    const response = await this.fetchWithTimeout(`${this.baseUrl}/api/v1/tasks/${id}/toggle`, {
      method: 'PATCH',
      headers: await this.getHeadersWithAuth(),
      body: JSON.stringify({ completed: isCompleted }),
    }, 30000); // 30 second timeout
    return this.handleResponse<Task>(response);
  }

  // Helper function to transform Task to Todo
  private transformTaskToTodo(task: Task): Todo {
    return {
      id: task.id.toString(),
      title: task.title,
      description: task.description,
      is_completed: task.completed,
      status: task.completed ? 'completed' : 'pending',
      priority: task.priority,
      due_date: task.due_date,
      user_id: task.owner_id.toString(),
      created_at: task.created_at,
      updated_at: task.updated_at,
    };
  }

  // Todo methods (alias to Task methods for backward compatibility)
  async getTodos(skip: number = 0, limit: number = 100): Promise<Todo[]> {
    const tasks = await this.getTodoItems(skip, limit);
    return tasks.map(task => this.transformTaskToTodo(task));
  }

  async createTodo(todoData: TodoCreate): Promise<Todo> {
    const backendData = transformFrontendTodoCreateToBackend(todoData);
    const task = await this.createTodoItem(backendData);
    return this.transformTaskToTodo(task);
  }

  async updateTodo(id: string, todoData: TodoUpdate): Promise<Todo> {
    const backendData = transformFrontendTodoUpdateToBackend(todoData);
    const task = await this.updateTodoItem(id, backendData);
    return this.transformTaskToTodo(task);
  }

  async deleteTodo(id: string): Promise<void> {
    return this.deleteTodoItem(id);
  }

  async getTodoById(id: string): Promise<Todo> {
    const task = await this.getTodoItemById(id);
    return this.transformTaskToTodo(task);
  }

  async markTodoComplete(id: string, isCompleted: boolean = true): Promise<Todo> {
    const task = await this.markTodoItemComplete(id, isCompleted);
    return this.transformTaskToTodo(task);
  }

  // Task methods (alias to TodoItem methods for dashboard usage)
  async getTasks(): Promise<Task[]> {
    return this.getTodoItems(0, 1000); // Get all tasks
  }

  async createTask(taskData: TaskCreate): Promise<Task> {
    return this.createTodoItem(taskData);
  }

  async updateTask(id: string, taskData: TaskUpdate): Promise<Task> {
    return this.updateTodoItem(id, taskData);
  }

  async deleteTask(id: string): Promise<void> {
    return this.deleteTodoItem(id);
  }
}

// Create a singleton instance of the API client
export const apiClient = new ApiClient();

// Health check function to test backend connectivity
export const checkBackendHealth = async (): Promise<{ healthy: boolean; error?: string }> => {
  try {
    // Use the API client's fetchWithTimeout method for consistent error handling and timeouts
    const response = await apiClient.fetchWithTimeout(`${apiClient.getBaseUrl()}/health`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      }
    }, 5000); // 5-second timeout for health check

    const data = await response.json();

    if (response.ok && (data.status === 'healthy' || data.status === 'ok')) {
      return { healthy: true };
    } else {
      return { healthy: false, error: `Backend responded with status: ${data.status || 'unknown'}` };
    }
  } catch (error) {
    console.error('Backend health check failed:', error);
    // Check if it's a network error vs other types of errors
    if (error instanceof TypeError && error.message.includes('fetch')) {
      return {
        healthy: false,
        error: 'Cannot connect to backend server. Please ensure the backend service is running and accessible.'
      };
    } else if (error instanceof Error && error.message.includes('timeout')) {
      return {
        healthy: false,
        error: 'Backend health check timed out. The server may be slow to respond or unreachable.'
      };
    } else {
      return {
        healthy: false,
        error: `Backend health check failed: ${(error as Error).message || 'Unknown error'}`
      };
    }
  }
};

export default apiClient;