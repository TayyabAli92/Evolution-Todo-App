import React from 'react';

interface TodoSortControlsProps {
  sortBy: 'created_at' | 'due_date' | 'priority' | 'title';
  sortOrder: 'asc' | 'desc';
  onSortChange: (sortBy: 'created_at' | 'due_date' | 'priority' | 'title', sortOrder: 'asc' | 'desc') => void;
}

const TodoSortControls: React.FC<TodoSortControlsProps> = ({
  sortBy,
  sortOrder,
  onSortChange
}) => {
  const sortOptions = [
    { value: 'created_at', label: 'Created Date' },
    { value: 'due_date', label: 'Due Date' },
    { value: 'priority', label: 'Priority' },
    { value: 'title', label: 'Title' }
  ];

  const handleSortOptionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onSortChange(e.target.value as 'created_at' | 'due_date' | 'priority' | 'title', sortOrder);
  };

  const toggleSortOrder = () => {
    onSortChange(sortBy, sortOrder === 'asc' ? 'desc' : 'asc');
  };

  return (
    <div className="flex items-center space-x-2">
      <label htmlFor="sort-by" className="text-sm font-medium text-gray-700">
        Sort by:
      </label>
      <select
        id="sort-by"
        value={sortBy}
        onChange={handleSortOptionChange}
        className="block w-full pl-3 pr-10 py-1 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <button
        type="button"
        onClick={toggleSortOrder}
        className="inline-flex items-center px-2.5 py-1.5 border border-gray-300 shadow-sm text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
      >
        {sortOrder === 'asc' ? '↑' : '↓'}
      </button>
    </div>
  );
};

export default TodoSortControls;