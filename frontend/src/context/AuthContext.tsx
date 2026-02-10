'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode, useMemo } from 'react';
import { User } from '../types';
import { authUtils } from '../lib/auth';
import { ensureError, getErrorMessage } from '../lib/error-utils';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, firstName?: string, lastName?: string) => Promise<void>;
  logout: () => Promise<void>;
  getCurrentUser: () => Promise<User | null>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Check if user is authenticated on initial load
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        // Only check if user is authenticated if we have a token
        if (authUtils.isAuthenticated()) {
          const currentUser = await authUtils.getCurrentUser();
          if (currentUser) {
            setUser(currentUser);
          } else {
            setUser(null);
          }
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error('Error checking auth status:', error);
        setUser(null);
        // Clear any invalid tokens
        if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
        }
      } finally {
        setLoading(false);
      }
    };

    checkAuthStatus();
  }, []);

  // Memoize isAuthenticated to prevent unnecessary re-renders
  const isAuthenticated = useMemo(() => {
    // If we have a user, we're definitely authenticated
    if (user) return true;
    // Otherwise, check if there's a token in storage
    // This handles the case where token exists but user hasn't been fetched yet
    return authUtils.isAuthenticated();
  }, [user]);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      // Check backend connectivity before attempting login
      const { healthy, error } = await import('../lib/api').then(api => api.checkBackendHealth());
      if (!healthy) {
        throw new Error(`Backend connection error: ${error || 'Cannot connect to authentication server'}`);
      }

      const response = await authUtils.login({ email, password });

      // Get the current user after successful login to ensure we have complete user data
      const currentUser = await authUtils.getCurrentUser();
      setUser(currentUser);
    } catch (error) {
      // Ensure we throw a proper Error object with a string message
      throw ensureError(error);
    } finally {
      setLoading(false);
    }
  };

  const register = async (email: string, password: string, firstName?: string, lastName?: string) => {
    setLoading(true);
    try {
      // Check backend connectivity before attempting registration
      const { healthy, error } = await import('../lib/api').then(api => api.checkBackendHealth());
      if (!healthy) {
        throw new Error(`Backend connection error: ${error || 'Cannot connect to authentication server'}`);
      }

      const response = await authUtils.register({
        email,
        password,
        confirmPassword: password,
        first_name: firstName || undefined,
        last_name: lastName || undefined
      });

      // Get the current user after successful registration to ensure we have complete user data
      const currentUser = await authUtils.getCurrentUser();
      setUser(currentUser);
    } catch (error) {
      // Ensure we throw a proper Error object with a string message
      throw ensureError(error);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await authUtils.logout();
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const getCurrentUser = async (): Promise<User | null> => {
    const currentUser = await authUtils.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    } else {
      setUser(null);
    }
    return currentUser;
  };

  const value: AuthContextType = {
    user,
    loading,
    isAuthenticated,
    login,
    register,
    logout,
    getCurrentUser
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};