'use client';

import React, { useState, useEffect } from 'react';
import { apiClient } from '../../lib/api';
import { Task } from '../../types';
import TodoItem from '../../components/TodoItem';

const TodoPage: React.FC = () => {
  const [todoItems, setTodoItems] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [creating, setCreating] = useState<boolean>(false);
  const [updating, setUpdating] = useState<{[key: number]: boolean}>({});
  const [deleting, setDeleting] = useState<{[key: number]: boolean}>({});
  const [error, setError] = useState<string | null>(null);
  const [newTodoTitle, setNewTodoTitle] = useState<string>('');
  const [newTodoDescription, setNewTodoDescription] = useState<string>('');
  const [newTodoPriority, setNewTodoPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');
  const [formErrors, setFormErrors] = useState({
    title: '',
  });

  useEffect(() => {
    fetchTodoItems();
  }, []);

  const fetchTodoItems = async () => {
    try {
      setLoading(true);
      const items = await apiClient.getTodoItems();
      setTodoItems(items);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch todo items');
    } finally {
      setLoading(false);
    }
  };

  const validateTodoForm = () => {
    const newErrors = {
      title: !newTodoTitle.trim() ? 'Title is required' : '',
    };

    setFormErrors(newErrors);
    return !newErrors.title;
  };

  const handleCreateTodo = async (e: React.FormEvent) => {
    e.preventDefault();

    // Clear previous error
    setError(null);

    if (!validateTodoForm()) {
      return;
    }

    setCreating(true);
    try {
      const newTodo = await apiClient.createTodoItem({
        title: newTodoTitle,
        description: newTodoDescription,
        completed: false,
        priority: newTodoPriority
      });

      setTodoItems([newTodo, ...todoItems]);
      setNewTodoTitle('');
      setNewTodoDescription('');
      setNewTodoPriority('Medium'); // Reset to default
      setFormErrors({ title: '' }); // Clear form errors
    } catch (err: any) {
      setError(err.message || 'Failed to create todo item');
    } finally {
      setCreating(false);
    }
  };

  const handleToggleComplete = async (id: number, currentStatus: boolean) => {
    setUpdating(prev => ({ ...prev, [id]: true }));
    try {
      const updatedTodo = await apiClient.markTodoItemComplete(String(id), !currentStatus);

      setTodoItems(todoItems.map(item =>
        item.id === id ? updatedTodo : item
      ));
    } catch (err: any) {
      setError(err.message || 'Failed to update todo item');
    } finally {
      setUpdating(prev => {
        const newState = { ...prev };
        delete newState[id];
        return newState;
      });
    }
  };

  const handleDeleteTodo = async (id: number) => {
    setDeleting(prev => ({ ...prev, [id]: true }));
    try {
      await apiClient.deleteTodoItem(String(id));
      setTodoItems(todoItems.filter(item => item.id !== id));
    } catch (err: any) {
      setError(err.message || 'Failed to delete todo item');
    } finally {
      setDeleting(prev => {
        const newState = { ...prev };
        delete newState[id];
        return newState;
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-lg text-gray-700">Loading your tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Todo List</h1>
          <p className="text-gray-600">Manage your tasks efficiently</p>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg shadow-sm animate-fade-in">
            <p>{error}</p>
          </div>
        )}

        {/* Add Todo Form */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 animate-fade-in">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Add New Task</h2>
          <form onSubmit={handleCreateTodo}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                  Title *
                </label>
                <input
                  type="text"
                  id="title"
                  value={newTodoTitle}
                  onChange={(e) => {
                    setNewTodoTitle(e.target.value);
                    // Clear error when user starts typing
                    if (formErrors.title) {
                      setFormErrors({ title: '' });
                    }
                  }}
                  className={`w-full px-4 py-3 border ${
                    formErrors.title ? 'border-red-300' : 'border-gray-300'
                  } rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200`}
                  placeholder="What needs to be done?"
                  required
                />
                {formErrors.title && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.title}</p>
                )}
              </div>
              <div className="space-y-2">
                <label htmlFor="priority" className="block text-sm font-medium text-gray-700">
                  Priority
                </label>
                <select
                  id="priority"
                  value={newTodoPriority}
                  onChange={(e) => setNewTodoPriority(e.target.value as 'Low' | 'Medium' | 'High')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
            </div>
            <div className="mb-6">
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                id="description"
                value={newTodoDescription}
                onChange={(e) => setNewTodoDescription(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
                placeholder="Add details about this task..."
                rows={3}
              />
            </div>
            <button
              type="submit"
              disabled={creating}
              className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium rounded-lg hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-75 disabled:cursor-not-allowed"
            >
              {creating ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Adding...
                </span>
              ) : 'Add Task'}
            </button>
          </form>
        </div>

        {/* Todo List */}
        <div className="bg-white rounded-2xl shadow-lg p-6 animate-fade-in">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-800">Your Tasks</h2>
            <span className="bg-indigo-100 text-indigo-800 text-sm font-medium px-3 py-1 rounded-full">
              {todoItems.length} {todoItems.length === 1 ? 'task' : 'tasks'}
            </span>
          </div>

          {todoItems.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-gray-300 mb-6 flex justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks yet</h3>
              <p className="text-gray-500 max-w-md mx-auto">Add a new task to get started organizing your day!</p>
            </div>
          ) : (
            <ul className="space-y-4">
              {todoItems.map((item, index) => (
                <div key={item.id} className={`animate-slide-up ${index > 0 ? 'delay-100' : ''}`} style={{ animationDelay: `${index * 50}ms` }}>
                  <TodoItem
                    todoItem={item}
                    onToggleComplete={handleToggleComplete}
                    onDelete={handleDeleteTodo}
                    onUpdate={async (id: number, updatedData: any) => {
                      setUpdating(prev => ({ ...prev, [id]: true }));
                      try {
                        const updatedTodo = await apiClient.updateTodoItem(String(id), updatedData);
                        setTodoItems(todoItems.map(todo =>
                          todo.id === id ? updatedTodo : todo
                        ));
                      } catch (err: any) {
                        setError(err.message || 'Failed to update todo item');
                      } finally {
                        setUpdating(prev => {
                          const newState = { ...prev };
                          delete newState[id];
                          return newState;
                        });
                      }
                    }}
                    updating={updating[item.id] || false}
                    deleting={deleting[item.id] || false}
                  />
                </div>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default TodoPage;