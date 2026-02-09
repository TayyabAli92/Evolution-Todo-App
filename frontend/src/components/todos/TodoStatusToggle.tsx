import React from 'react';

interface TodoStatusToggleProps {
  currentStatus: 'pending' | 'in_progress' | 'completed';
  onStatusChange: (newStatus: 'pending' | 'in_progress' | 'completed') => void;
}

const TodoStatusToggle: React.FC<TodoStatusToggleProps> = ({ currentStatus, onStatusChange }) => {
  const getStatusClasses = (status: string) => {
    let baseClasses = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium";

    switch (status) {
      case 'pending':
        return `${baseClasses} ${
          currentStatus === 'pending'
            ? 'bg-blue-100 text-blue-800'
            : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
        }`;
      case 'in_progress':
        return `${baseClasses} ${
          currentStatus === 'in_progress'
            ? 'bg-yellow-100 text-yellow-800'
            : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
        }`;
      case 'completed':
        return `${baseClasses} ${
          currentStatus === 'completed'
            ? 'bg-green-100 text-green-800'
            : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
        }`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-800`;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return 'Pending';
      case 'in_progress': return 'In Progress';
      case 'completed': return 'Completed';
      default: return status;
    }
  };

  return (
    <div className="flex space-x-1">
      {(['pending', 'in_progress', 'completed'] as const).map((status) => (
        <button
          key={status}
          onClick={() => onStatusChange(status)}
          className={getStatusClasses(status)}
          title={`Change status to ${getStatusText(status)}`}
        >
          {getStatusText(status)}
        </button>
      ))}
    </div>
  );
};

export default TodoStatusToggle;