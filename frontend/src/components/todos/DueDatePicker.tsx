import React from 'react';

interface DueDatePickerProps {
  selectedDate: string | null;
  onSelectDate: (date: string | null) => void;
}

const DueDatePicker: React.FC<DueDatePickerProps> = ({
  selectedDate,
  onSelectDate
}) => {
  const formatDateForInput = (dateString: string | null): string => {
    if (!dateString) return '';

    const date = new Date(dateString);
    // Format as YYYY-MM-DD for input type=date
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    onSelectDate(value || null);
  };

  return (
    <div className="space-y-1">
      <label htmlFor="due-date" className="block text-sm font-medium text-gray-700">
        Due Date
      </label>
      <input
        type="date"
        id="due-date"
        value={formatDateForInput(selectedDate)}
        onChange={handleDateChange}
        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
      />
      <div className="mt-2 flex space-x-2">
        <button
          type="button"
          onClick={() => onSelectDate(null)}
          className="text-xs text-gray-500 hover:text-gray-700"
        >
          Clear
        </button>
        <button
          type="button"
          onClick={() => onSelectDate(new Date().toISOString().split('T')[0])}
          className="text-xs text-indigo-600 hover:text-indigo-500"
        >
          Today
        </button>
        <button
          type="button"
          onClick={() => {
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            onSelectDate(tomorrow.toISOString().split('T')[0]);
          }}
          className="text-xs text-indigo-600 hover:text-indigo-500"
        >
          Tomorrow
        </button>
      </div>
    </div>
  );
};

export default DueDatePicker;