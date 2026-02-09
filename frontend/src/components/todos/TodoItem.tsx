import React, { useState } from 'react';
import { Todo } from '../../types';
import TodoStatusToggle from './TodoStatusToggle';
import DeleteTodoModal from './DeleteTodoModal';

interface TodoItemProps {
  todo: Todo;
  onUpdate: (id: string, updatedData: Partial<Todo>) => void;
  onDelete: (id: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onUpdate, onDelete }) => {
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);

  // Derive status from is_completed if not provided
  const derivedStatus = todo.status || (todo.is_completed ? 'completed' : 'pending');

  const handleStatusChange = (newStatus: 'pending' | 'in_progress' | 'completed') => {
    // Convert status to is_completed for the Todo type
    const isCompleted = newStatus === 'completed';
    onUpdate(todo.id, { is_completed: isCompleted, status: newStatus });
  };

  const handleDeleteConfirm = () => {
    onDelete(todo.id);
    setShowDeleteModal(false);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="relative bg-white px-6 py-5 shadow-sm border border-gray-200 rounded-lg">
      <div className="flex items-start">
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between">
            <p className={`text-sm font-medium ${derivedStatus === 'completed' ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
              {todo.title}
            </p>
            <div className="ml-2 flex-shrink-0 flex">
              <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getPriorityColor(todo.priority)}`}>
                {todo.priority}
              </span>
            </div>
          </div>

          {todo.description && (
            <div className="mt-2">
              <p className="text-sm text-gray-500">
                {todo.description}
              </p>
            </div>
          )}

          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center text-xs text-gray-500">
              {todo.due_date && (
                <span>
                  Due: <time dateTime={todo.due_date}>{formatDate(todo.due_date)}</time>
                </span>
              )}
            </div>

            <div className="flex items-center space-x-2">
              <TodoStatusToggle
                currentStatus={derivedStatus}
                onStatusChange={handleStatusChange}
              />

              <button
                onClick={() => setShowDeleteModal(true)}
                className="inline-flex items-center px-2.5 py-0.5 border border-transparent text-xs font-medium rounded text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <DeleteTodoModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDeleteConfirm}
        todoTitle={todo.title}
      />
    </div>
  );
};

export default TodoItem;