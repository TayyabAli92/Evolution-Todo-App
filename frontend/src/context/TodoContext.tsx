'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Todo, TodoCreate, TodoUpdate } from '../types';
import { apiClient } from '../lib/api';
import { getStatusFromTodo } from '../lib/data-transformers';
import { getErrorMessage } from '../lib/error-utils';

interface TodoContextType {
  todos: Todo[];
  loading: boolean;
  error: string | null;
  fetchTodos: (status?: string, priority?: string, categoryId?: string, limit?: number, offset?: number) => Promise<void>;
  addTodo: (todo: TodoCreate) => Promise<void>;
  updateTodo: (id: string, todo: TodoUpdate) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

interface TodoProviderProps {
  children: ReactNode;
}

export const TodoProvider: React.FC<TodoProviderProps> = ({ children }) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTodos = async (
    status?: string,
    priority?: string,
    categoryId?: string,
    limit: number = 50,
    offset: number = 0
  ) => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.getTodos(status, priority, categoryId, limit, offset);
      setTodos(response);
    } catch (err: any) {
      const errorMessage = getErrorMessage(err);
      setError(errorMessage || 'Failed to fetch todos');
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async (todo: TodoCreate) => {
    setLoading(true);
    setError(null);

    try {
      const newTodo = await apiClient.createTodo(todo);
      setTodos(prev => [newTodo, ...prev]);
    } catch (err: any) {
      const errorMessage = getErrorMessage(err);
      setError(errorMessage || 'Failed to add todo');
    } finally {
      setLoading(false);
    }
  };

  const updateTodo = async (id: string, todo: TodoUpdate) => {
    setLoading(true);
    setError(null);

    try {
      const updatedTodo = await apiClient.updateTodo(id, todo);
      setTodos(prev => prev.map(t => t.id === id ? updatedTodo : t));
    } catch (err: any) {
      const errorMessage = getErrorMessage(err);
      setError(errorMessage || 'Failed to update todo');
    } finally {
      setLoading(false);
    }
  };

  const deleteTodo = async (id: string) => {
    setLoading(true);
    setError(null);

    try {
      await apiClient.deleteTodo(id);
      setTodos(prev => prev.filter(t => t.id !== id));
    } catch (err: any) {
      const errorMessage = getErrorMessage(err);
      setError(errorMessage || 'Failed to delete todo');
    } finally {
      setLoading(false);
    }
  };

  const value: TodoContextType = {
    todos,
    loading,
    error,
    fetchTodos,
    addTodo,
    updateTodo,
    deleteTodo
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};

export const useTodo = (): TodoContextType => {
  const context = useContext(TodoContext);
  if (context === undefined) {
    throw new Error('useTodo must be used within a TodoProvider');
  }
  return context;
};