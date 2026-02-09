import React, { useState } from 'react';
import { Task, Category } from '../types';

interface EditTaskModalProps {
  task: Task;
  categories: Category[];
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedTask: Task) => void;
  onError: (error: string) => void;
}

const EditTaskModal: React.FC<EditTaskModalProps> = ({
  task,
  categories,
  isOpen,
  onClose,
  onSave,
  onError
}) => {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || '');
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High'>(task.priority as 'Low' | 'Medium' | 'High');
  const [dueDate, setDueDate] = useState(task.due_date || '');
  const [categoryId, setCategoryId] = useState(task.category_id || '');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // In the actual implementation, this would call the API
      // For now, we'll simulate the update
      const updatedTask = {
        ...task,
        title,
        description,
        priority,
        due_date: dueDate,
        category_id: categoryId,
        updated_at: new Date().toISOString()
      };

      onSave(updatedTask);
      onClose();
    } catch (err: any) {
      onError(err.message || 'Failed to update task');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-900 rounded-xl border-2 border-yellow-500/50 w-full max-w-md shadow-[0_0_40px_rgba(234,179,8,0.3)]">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-yellow-400 font-mono">EDIT_TASK</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="edit-title" className="block text-sm font-bold text-yellow-300 mb-2 font-mono">
                TASK_TITLE *
              </label>
              <input
                type="text"
                id="edit-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 border-2 text-yellow-300 border-yellow-500/50 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all duration-300 bg-gray-800 font-mono shadow-[0_0_10px_rgba(234,179,8,0.2)]"
                placeholder="Enter task title..."
                required
              />
            </div>

            <div>
              <label htmlFor="edit-description" className="block text-sm font-bold text-yellow-300 mb-2 font-mono">
                DESCRIPTION
              </label>
              <textarea
                id="edit-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="w-full px-4 py-3 border-2 text-yellow-300 border-yellow-500/50 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all duration-300 bg-gray-800 font-mono shadow-[0_0_10px_rgba(234,179,8,0.2)]"
                placeholder="Enter task description..."
              ></textarea>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="edit-priority" className="block text-sm font-bold text-yellow-300 mb-2 font-mono">
                  PRIORITY
                </label>
                <select
                  id="edit-priority"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as 'Low' | 'Medium' | 'High')}
                  className="w-full px-4 py-3 border-2 text-yellow-300 border-yellow-500/50 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all duration-300 bg-gray-800 font-mono shadow-[0_0_10px_rgba(234,179,8,0.2)]"
                >
                  <option value="Low">LOW</option>
                  <option value="Medium">MEDIUM</option>
                  <option value="High">HIGH</option>
                </select>
              </div>

              <div>
                <label htmlFor="edit-category" className="block text-sm font-bold text-yellow-300 mb-2 font-mono">
                  CATEGORY
                </label>
                <select
                  id="edit-category"
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full px-4 py-3 border-2 text-yellow-300 border-yellow-500/50 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all duration-300 bg-gray-800 font-mono shadow-[0_0_10px_rgba(234,179,8,0.2)]"
                >
                  <option value="">None</option>
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="edit-due_date" className="block text-sm font-bold text-yellow-300 mb-2 font-mono">
                DUE_DATE
              </label>
              <input
                type="date"
                id="edit-due_date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-4 py-3 border-2 text-yellow-300 border-yellow-500/50 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all duration-300 bg-gray-800 font-mono shadow-[0_0_10px_rgba(234,179,8,0.2)]"
              />
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 bg-gray-700 text-gray-300 font-bold rounded-lg hover:bg-gray-600 transition-all duration-300 border-2 border-gray-600/50 font-mono"
                disabled={isSubmitting}
              >
                CANCEL
              </button>
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-yellow-600 to-orange-600 text-white font-bold rounded-lg hover:from-yellow-700 hover:to-orange-700 transition-all duration-300 shadow-[0_0_20px_rgba(234,179,8,0.4)] hover:shadow-[0_0_30px_rgba(234,179,8,0.6)] transform hover:scale-105 flex items-center font-mono border-2 border-yellow-500/50 disabled:opacity-50"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    UPDATING...
                  </>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    UPDATE_TASK
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditTaskModal;