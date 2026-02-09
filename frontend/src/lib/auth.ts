import { User, UserRegistration, UserLogin, LoginResponse } from '../types';
import { apiClient } from './api';
import { useState, useEffect } from 'react';

// Authentication utilities for the frontend
class AuthUtils {
  // Check if user is authenticated
  isAuthenticated(): boolean {
    // Check if we're in the browser environment before accessing localStorage
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
      return false;
    }
    const token = localStorage.getItem('access_token');
    return !!token;
  }

  // Get current user from localStorage or API
  async getCurrentUser(): Promise<User | null> {
    if (!this.isAuthenticated()) {
      return null;
    }

    try {
      const user = await apiClient.getCurrentUser();
      return user;
    } catch (error: any) {
      console.error('Failed to get current user:', error);
      // Only logout if the error is related to authentication
      if (error.message && (error.message.includes('401') || error.message.includes('Unauthorized'))) {
        this.logout(); // Clear invalid token
      }
      return null;
    }
  }

  // Login user
  async login(credentials: UserLogin): Promise<LoginResponse> {
    try {
      const response = await apiClient.login(credentials);

      // Store the token in localStorage
      // Check if we're in the browser environment before accessing localStorage
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        const accessToken = response.access_token || response.token;
        if (accessToken) {
          localStorage.setItem('access_token', accessToken);
        }

        if (response.refresh_token) {
          localStorage.setItem('refresh_token', response.refresh_token);
        }
      }

      return response;
    } catch (error) {
      console.error('AuthUtils login error:', error);
      if (error instanceof Error && (error.message.includes('Failed to fetch') || error.message.includes('Network error'))) {
        throw new Error('Unable to connect to the authentication server. Please ensure the backend service is running and accessible.');
      }
      throw error;
    }
  }

  // Register user
  async register(userData: UserRegistration): Promise<any> {
    const response = await apiClient.register(userData);

    // Store the token in localStorage
    // The registration endpoint now returns token instead of access_token
    // Check if we're in the browser environment before accessing localStorage
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      const accessToken = response.token || response.access_token;
      if (accessToken) {
        localStorage.setItem('access_token', accessToken);
      }

      if (response.refresh_token) {
        localStorage.setItem('refresh_token', response.refresh_token);
      }
    }

    return response;
  }

  // Logout user
  async logout(): Promise<void> {
    await apiClient.logout();
  }

  // Get authentication token
  getToken(): string | null {
    // Check if we're in the browser environment before accessing localStorage
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
      return null;
    }
    return localStorage.getItem('access_token');
  }

  // Refresh token (if needed)
  async refreshToken(): Promise<string | null> {
    // Check if we're in the browser environment before accessing localStorage
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
      return null;
    }

    const refreshToken = localStorage.getItem('refresh_token');
    if (!refreshToken) {
      return null;
    }

    try {
      // Call the backend refresh token endpoint
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000'}/api/v1/auth/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ refresh_token: refreshToken })
      });

      if (!response.ok) {
        // If refresh fails, clear stored tokens
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        return null;
      }

      const result = await response.json();

      // Store the new access token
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
}

// Create a singleton instance of the auth utilities
export const authUtils = new AuthUtils();

// React hook for session management in client components
export function useSession() {
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        let token = null;
        // Check if we're in the browser environment before accessing localStorage
        if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
          token = localStorage.getItem('access_token');
        }

        if (token) {
          // Simulate API call to validate session
          const user = await authUtils.getCurrentUser();
          if (user) {
            setData({ user, token });
          } else {
            setData(null);
          }
        } else {
          setData(null);
        }
      } catch (error) {
        console.error('Error checking auth status:', error);
        setData(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  return { data, isLoading };
}

export default authUtils;