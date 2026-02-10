'use client';

import React, { useState } from 'react';
import { Task } from '../types';

interface TodoItemProps {
  todoItem: Task;
  onToggleComplete: (id: number, currentStatus: boolean) => void;
  onDelete: (id: number) => void;
  onUpdate: (id: number, updatedData: any) => void;
  updating?: boolean;
  deleting?: boolean;
}

const TodoItem: React.FC<TodoItemProps> = ({ todoItem, onToggleComplete, onDelete, onUpdate, updating = false, deleting = false }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [editTitle, setEditTitle] = useState(todoItem.title);
  const [editDescription, setEditDescription] = useState(todoItem.description || '');
  const [editPriority, setEditPriority] = useState(todoItem.priority);
  const [editErrors, setEditErrors] = useState({
    title: '',
  });

  const handleToggleComplete = () => {
    onToggleComplete(todoItem.id, todoItem.completed);
  };

  const handleDeleteClick = () => {
    setShowDeleteConfirm(true);
  };

  const handleDeleteConfirm = () => {
    onDelete(todoItem.id);
    setShowDeleteConfirm(false);
  };

  const handleDeleteCancel = () => {
    setShowDeleteConfirm(false);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const validateEditForm = () => {
    const newErrors = {
      title: !editTitle.trim() ? 'Title is required' : '',
    };

    setEditErrors(newErrors);
    return !newErrors.title;
  };

  const handleSave = () => {
    if (!validateEditForm()) {
      return;
    }

    onUpdate(todoItem.id, {
      title: editTitle,
      description: editDescription,
      priority: editPriority
    });
    setIsEditing(false);
    setEditErrors({ title: '' }); // Clear errors after saving
  };

  const handleCancel = () => {
    setEditTitle(todoItem.title);
    setEditDescription(todoItem.description || '');
    setEditPriority(todoItem.priority);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      handleCancel();
    } else if (e.key === 'Enter' && e.ctrlKey) {
      handleSave();
    }
  };

  return (
    <li
      className={`flex items-center justify-between p-5 border rounded-xl transition-all duration-300 ${
        todoItem.completed
          ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200 shadow-sm hover:shadow-md'
          : 'bg-white border-gray-200 shadow-sm hover:shadow-md'
      }`}
    >
      {isEditing ? (
        <div className="flex-1">
          <div className="mb-3">
            <input
              type="text"
              value={editTitle}
              onChange={(e) => {
                setEditTitle(e.target.value);
                // Clear error when user starts typing
                if (editErrors.title) {
                  setEditErrors({ title: '' });
                }
              }}
              className={`w-full px-4 py-2 border ${
                editErrors.title ? 'border-red-300' : 'border-gray-300'
              } rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-base font-medium`}
              autoFocus
              onKeyDown={handleKeyDown}
            />
            {editErrors.title && (
              <p className="mt-1 text-sm text-red-600">{editErrors.title}</p>
            )}
          </div>
          <div className="mb-3">
            <textarea
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
              rows={2}
              placeholder="Description (optional)"
              onKeyDown={handleKeyDown}
            />
          </div>
          <div className="flex items-center gap-3 mb-4">
            <select
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value as 'Low' | 'Medium' | 'High')}
              className="text-sm border border-gray-300 rounded-lg px-3 py-1.5"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm rounded-lg hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-200 shadow-sm"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="px-4 py-2 bg-gray-200 text-gray-700 text-sm rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition duration-200"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-start flex-1">
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={todoItem.completed}
                onChange={handleToggleComplete}
                disabled={updating}
                className={`h-5 w-5 rounded focus:ring-indigo-500 cursor-pointer ${
                  updating ? 'text-gray-400' : 'text-indigo-600'
                }`}
              />
              {updating && (
                <div className="ml-1">
                  <svg className="animate-spin h-4 w-4 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                </div>
              )}
            </div>
            <div className="ml-4 flex-1 min-w-0">
              <h3 className={`font-medium text-lg ${todoItem.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                {todoItem.title}
              </h3>
              {todoItem.description && (
                <p className="text-sm text-gray-600 mt-1 truncate">{todoItem.description}</p>
              )}
              <div className="flex flex-wrap items-center gap-3 mt-2.5">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  todoItem.priority === 'High' ? 'bg-red-100 text-red-800' :
                  todoItem.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {todoItem.priority.charAt(0).toUpperCase() + todoItem.priority.slice(1)} priority
                </span>
                <span className="text-xs text-gray-500">
                  {new Date(todoItem.created_at).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
          <div className="flex space-x-1.5 ml-2">
            <button
              onClick={handleEdit}
              className="text-blue-600 hover:text-blue-800 p-2 rounded-lg hover:bg-blue-50 transition duration-200 group"
              aria-label="Edit task"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:scale-110 transition-transform duration-200" viewBox="0 0 20 20" fill="currentColor">
                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
              </svg>
            </button>
            {deleting ? (
              <div className="text-red-600 p-2 rounded-lg">
                <svg className="animate-spin h-5 w-5 text-red-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </div>
            ) : (
              <button
                onClick={handleDeleteClick}
                className="text-red-600 hover:text-red-800 p-2 rounded-lg hover:bg-red-50 transition duration-200 group"
                aria-label="Delete task"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:scale-110 transition-transform duration-200" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </button>
            )}
          </div>
        </>
      )}
      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4 shadow-xl transform transition-all duration-300 scale-95 animate-scale-in">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">Delete Task</h3>
                <p className="text-gray-600 mt-1">Are you sure you want to delete "{todoItem.title}"? This action cannot be undone.</p>
              </div>
            </div>
            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={handleDeleteCancel}
                className="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteConfirm}
                className="px-4 py-2 text-white bg-gradient-to-r from-red-600 to-red-700 rounded-lg hover:from-red-700 hover:to-red-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition duration-200 shadow-md"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </li>
  );
};

export default TodoItem;