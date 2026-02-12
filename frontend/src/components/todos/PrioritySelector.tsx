import React from 'react';

interface PrioritySelectorProps {
  selectedPriority: 'Low' | 'Medium' | 'High';
  onSelectPriority: (priority: 'Low' | 'Medium' | 'High') => void;
}

const PrioritySelector: React.FC<PrioritySelectorProps> = ({
  selectedPriority,
  onSelectPriority
}) => {
  const priorities = [
    { value: 'Low', label: 'Low', color: 'text-green-600', bgColor: 'bg-green-100' },
    { value: 'Medium', label: 'Medium', color: 'text-yellow-600', bgColor: 'bg-yellow-100' },
    { value: 'High', label: 'High', color: 'text-red-600', bgColor: 'bg-red-100' }
  ];

  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-gray-700">Priority</label>
      <div className="flex space-x-2">
        {priorities.map((priority) => (
          <button
            key={priority.value}
            type="button"
            onClick={() => onSelectPriority(priority.value as 'Low' | 'Medium' | 'High')}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium ${
              selectedPriority === priority.value
                ? `${priority.bgColor} ${priority.color} ring-2 ring-offset-2 ring-${priority.color.replace('text-', '').replace('600', '500')}`
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {priority.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PrioritySelector;