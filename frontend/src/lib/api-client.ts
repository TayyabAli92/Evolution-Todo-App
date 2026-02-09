import authUtils from './auth';

/**
 * API client wrapper that forwards requests through the proxy to add Authorization header with JWT
 */
export class ApiClient {
  private proxyBaseUrl: string;

  constructor(proxyBaseUrl?: string) {
    this.proxyBaseUrl = proxyBaseUrl || '/api/proxy';
  }

  /**
   * Generic GET request with auth via proxy
   */
  async get<T>(endpoint: string): Promise<T> {
    const token = authUtils.getToken();
    const url = `${this.proxyBaseUrl}?endpoint=${encodeURIComponent(endpoint)}`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` }),
      },
    });

    if (!response.ok) {
      throw new Error(`GET request failed: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Generic POST request with auth via proxy
   */
  async post<T>(endpoint: string, data: any): Promise<T> {
    const token = authUtils.getToken();
    const url = `${this.proxyBaseUrl}?endpoint=${encodeURIComponent(endpoint)}`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` }),
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`POST request failed: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Generic PUT request with auth via proxy
   */
  async put<T>(endpoint: string, data: any): Promise<T> {
    const token = authUtils.getToken();
    const url = `${this.proxyBaseUrl}?endpoint=${encodeURIComponent(endpoint)}`;

    const response = await fetch(url, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` }),
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`PUT request failed: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Generic DELETE request with auth via proxy
   */
  async delete<T>(endpoint: string): Promise<T> {
    const token = authUtils.getToken();
    const url = `${this.proxyBaseUrl}?endpoint=${encodeURIComponent(endpoint)}`;

    const response = await fetch(url, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` }),
      },
    });

    if (!response.ok) {
      throw new Error(`DELETE request failed: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * PATCH request with auth via proxy (for marking tasks complete)
   */
  async patch<T>(endpoint: string, data: any): Promise<T> {
    const token = authUtils.getToken();
    const url = `${this.proxyBaseUrl}?endpoint=${encodeURIComponent(endpoint)}`;

    const response = await fetch(url, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` }),
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`PATCH request failed: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }
}

// Export a singleton instance
export const apiClient = new ApiClient();