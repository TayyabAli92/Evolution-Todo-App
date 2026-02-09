'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { apiClient } from '@/lib/api';
import { Task } from '@/types';
import { getErrorMessage } from '@/lib/error-utils';

interface TaskFormData {
  title: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High';
  due_date?: string;
}

export default function DashboardPage() {
  const { user, loading: authLoading, logout } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTask, setNewTask] = useState<TaskFormData>({
    title: '',
    description: '',
    priority: 'Medium',
    due_date: ''
  });
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [editTask, setEditTask] = useState<TaskFormData>({
    title: '',
    description: '',
    priority: 'Medium',
    due_date: ''
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login');
      return;
    }

    if (user) {
      fetchTasks();
    }
  }, [authLoading, user, router]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const tasksData = await apiClient.getTasks();
      setTasks(tasksData);
    } catch (err: any) {
      const errorMessage = getErrorMessage(err);
      setError(errorMessage || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const validateForm = (data: TaskFormData): boolean => {
    const errors: Record<string, string> = {};

    if (!data.title.trim()) {
      errors.title = 'Title is required';
    }

    if (data.description && data.description.length > 500) {
      errors.description = 'Description is too long';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm(newTask)) return;

    try {
      const createdTask = await apiClient.createTask(newTask);
      setTasks([createdTask, ...tasks]);
      setNewTask({
        title: '',
        description: '',
        priority: 'Medium',
        due_date: ''
      });
      setShowAddForm(false);
      setError(null);
    } catch (err: any) {
      const errorMessage = getErrorMessage(err);
      setError(errorMessage || 'Failed to create task');
    }
  };

  const handleUpdateTask = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!editingTask || !validateForm(editTask)) return;

    try {
      const updatedTask = await apiClient.updateTask(String(editingTask.id), editTask);
      setTasks(tasks.map(task => task.id === editingTask.id ? updatedTask : task));
      setEditingTask(null);
      setEditTask({
        title: '',
        description: '',
        priority: 'Medium',
        due_date: ''
      });
      setError(null);
    } catch (err: any) {
      const errorMessage = getErrorMessage(err);
      setError(errorMessage || 'Failed to update task');
    }
  };

  const handleDeleteTask = async (taskId: string | number) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;

    try {
      await apiClient.deleteTask(String(taskId));
      setTasks(tasks.filter(task => task.id !== taskId));
      setError(null);
    } catch (err: any) {
      const errorMessage = getErrorMessage(err);
      setError(errorMessage || 'Failed to delete task');
    }
  };

  const openEditModal = (task: Task) => {
    setEditingTask(task);
    setEditTask({
      title: task.title,
      description: task.description || '',
      priority: task.priority as 'Low' | 'Medium' | 'High',
      due_date: task.due_date || ''
    });
  };

  const closeEditModal = () => {
    setEditingTask(null);
    setEditTask({
      title: '',
      description: '',
      priority: 'Medium',
      due_date: ''
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>, formType: 'new' | 'edit') => {
    const { name, value } = e.target;

    if (formType === 'new') {
      setNewTask(prev => ({ ...prev, [name]: value }));
    } else {
      setEditTask(prev => ({ ...prev, [name]: value }));
    }

    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  if (!user) {
    return null; // Redirect handled by useEffect
  }

  return (
    <div className="min-h-screen bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-cyan-400">Dashboard</h1>
            <p className="text-gray-400">Welcome back, {user.first_name || user.email}</p>
          </div>
          <button
            onClick={logout}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
          >
            Logout
          </button>
        </header>

        {error && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 text-red-200 rounded">
            {error}
          </div>
        )}

        {/* Add Task Form */}
        {showAddForm ? (
          <div className="mb-8 p-6 bg-gray-800 rounded-lg border border-gray-700">
            <h2 className="text-xl font-bold text-cyan-400 mb-4">Add New Task</h2>
            <form onSubmit={handleAddTask} className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-1">Title *</label>
                <input
                  type="text"
                  name="title"
                  value={newTask.title}
                  onChange={(e) => handleInputChange(e, 'new')}
                  className={`w-full p-3 rounded border ${
                    formErrors.title ? 'border-red-500 bg-red-900/20' : 'border-gray-600 bg-gray-700'
                  }`}
                  placeholder="Task title"
                />
                {formErrors.title && (
                  <p className="text-red-400 text-sm mt-1">{formErrors.title}</p>
                )}
              </div>

              <div>
                <label className="block text-gray-300 mb-1">Description</label>
                <textarea
                  name="description"
                  value={newTask.description}
                  onChange={(e) => handleInputChange(e, 'new')}
                  className={`w-full p-3 rounded border ${
                    formErrors.description ? 'border-red-500 bg-red-900/20' : 'border-gray-600 bg-gray-700'
                  }`}
                  placeholder="Task description"
                  rows={3}
                />
                {formErrors.description && (
                  <p className="text-red-400 text-sm mt-1">{formErrors.description}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-300 mb-1">Priority</label>
                  <select
                    name="priority"
                    value={newTask.priority}
                    onChange={(e) => handleInputChange(e, 'new')}
                    className="w-full p-3 rounded border border-gray-600 bg-gray-700"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-300 mb-1">Due Date</label>
                  <input
                    type="date"
                    name="due_date"
                    value={newTask.due_date}
                    onChange={(e) => handleInputChange(e, 'new')}
                    className="w-full p-3 rounded border border-gray-600 bg-gray-700"
                  />
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  type="submit"
                  className="px-6 py-3 bg-cyan-600 text-white rounded hover:bg-cyan-700 transition-colors"
                >
                  Create Task
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-6 py-3 bg-gray-700 text-gray-300 rounded hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        ) : (
          <button
            onClick={() => setShowAddForm(true)}
            className="mb-8 px-6 py-3 bg-cyan-600 text-white rounded hover:bg-cyan-700 transition-colors"
          >
            Add New Task
          </button>
        )}

        {/* Tasks List */}
        <div>
          <h2 className="text-2xl font-bold text-cyan-400 mb-6">Your Tasks</h2>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
            </div>
          ) : tasks.length === 0 ? (
            <div className="text-center py-12 bg-gray-800/50 rounded-lg border border-gray-700">
              <p className="text-gray-400">No tasks yet. Create your first task!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className={`p-6 rounded-lg border ${
                    task.completed
                      ? 'border-green-500/50 bg-green-900/10'
                      : task.priority === 'High'
                        ? 'border-red-500/50 bg-red-900/10'
                        : task.priority === 'Medium'
                          ? 'border-yellow-500/50 bg-yellow-900/10'
                          : 'border-cyan-500/50 bg-cyan-900/10'
                  }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className={`font-bold ${
                      task.completed ? 'line-through text-gray-400' : 'text-white'
                    }`}>
                      {task.title}
                    </h3>
                    <span className={`px-2 py-1 rounded text-xs ${
                      task.priority === 'High'
                        ? 'bg-red-500/30 text-red-300'
                        : task.priority === 'Medium'
                          ? 'bg-yellow-500/30 text-yellow-300'
                          : 'bg-cyan-500/30 text-cyan-300'
                    }`}>
                      {task.priority}
                    </span>
                  </div>

                  {task.description && (
                    <p className="text-gray-400 text-sm mb-4">{task.description}</p>
                  )}

                  {task.due_date && (
                    <p className="text-gray-500 text-xs mb-4">
                      Due: {new Date(task.due_date).toLocaleDateString()}
                    </p>
                  )}

                  <div className="flex justify-between">
                    <button
                      onClick={() => openEditModal(task)}
                      className="px-3 py-1 bg-yellow-600/30 text-yellow-300 rounded hover:bg-yellow-600/50 transition-colors text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteTask(task.id)}
                      className="px-3 py-1 bg-red-600/30 text-red-300 rounded hover:bg-red-600/50 transition-colors text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Edit Task Modal */}
      {editingTask && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800 rounded-lg border border-gray-700 w-full max-w-md p-6">
            <h2 className="text-xl font-bold text-cyan-400 mb-4">Edit Task</h2>

            <form onSubmit={handleUpdateTask} className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-1">Title *</label>
                <input
                  type="text"
                  name="title"
                  value={editTask.title}
                  onChange={(e) => handleInputChange(e, 'edit')}
                  className={`w-full p-3 rounded border ${
                    formErrors.title ? 'border-red-500 bg-red-900/20' : 'border-gray-600 bg-gray-700'
                  }`}
                  placeholder="Task title"
                />
                {formErrors.title && (
                  <p className="text-red-400 text-sm mt-1">{formErrors.title}</p>
                )}
              </div>

              <div>
                <label className="block text-gray-300 mb-1">Description</label>
                <textarea
                  name="description"
                  value={editTask.description}
                  onChange={(e) => handleInputChange(e, 'edit')}
                  className={`w-full p-3 rounded border ${
                    formErrors.description ? 'border-red-500 bg-red-900/20' : 'border-gray-600 bg-gray-700'
                  }`}
                  placeholder="Task description"
                  rows={3}
                />
                {formErrors.description && (
                  <p className="text-red-400 text-sm mt-1">{formErrors.description}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-300 mb-1">Priority</label>
                  <select
                    name="priority"
                    value={editTask.priority}
                    onChange={(e) => handleInputChange(e, 'edit')}
                    className="w-full p-3 rounded border border-gray-600 bg-gray-700"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-300 mb-1">Due Date</label>
                  <input
                    type="date"
                    name="due_date"
                    value={editTask.due_date}
                    onChange={(e) => handleInputChange(e, 'edit')}
                    className="w-full p-3 rounded border border-gray-600 bg-gray-700"
                  />
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  type="submit"
                  className="px-6 py-3 bg-cyan-600 text-white rounded hover:bg-cyan-700 transition-colors"
                >
                  Update Task
                </button>
                <button
                  type="button"
                  onClick={closeEditModal}
                  className="px-6 py-3 bg-gray-700 text-gray-300 rounded hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}