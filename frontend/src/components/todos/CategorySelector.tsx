import React, { useState, useEffect } from 'react';
import { Category, CategoryCreate } from '../../types';
import { apiClient } from '../../lib/api';
import { getErrorMessage } from '../../lib/error-utils';

interface CategorySelectorProps {
  selectedCategoryId?: string;
  onSelectCategory: (categoryId: string | null) => void;
  onCreateCategory: (category: CategoryCreate) => void;
}

const CategorySelector: React.FC<CategorySelectorProps> = ({
  selectedCategoryId,
  onSelectCategory,
  onCreateCategory
}) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [showCreateForm, setShowCreateForm] = useState<boolean>(false);
  const [newCategoryName, setNewCategoryName] = useState<string>('');
  const [newCategoryColor, setNewCategoryColor] = useState<string>('#3b82f6'); // Default blue

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const fetchedCategories = await apiClient.getCategories();
      setCategories(fetchedCategories);
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newCategoryName.trim()) return;

    try {
      const newCategory = await apiClient.createCategory({
        name: newCategoryName.trim(),
        color: newCategoryColor
      });

      setCategories([...categories, newCategory]);
      onCreateCategory({
        name: newCategoryName.trim(),
        color: newCategoryColor
      });
      setNewCategoryName('');
      setNewCategoryColor('#3b82f6');
      setShowCreateForm(false);
    } catch (error) {
      console.error('Failed to create category:', error);
    }
  };

  if (loading) {
    return (
      <div className="animate-pulse flex space-x-4">
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label htmlFor="category" className="block text-sm font-medium text-gray-700">
          Category
        </label>
        <button
          type="button"
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
        >
          {showCreateForm ? 'Cancel' : '+ New'}
        </button>
      </div>

      {showCreateForm && (
        <form onSubmit={handleCreateCategory} className="mb-3 p-3 bg-gray-50 rounded-md">
          <div className="space-y-2">
            <input
              type="text"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              placeholder="Category name"
              className="block w-full border border-gray-300 rounded-md shadow-sm py-1 px-2 text-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
            <div className="flex items-center space-x-2">
              <label className="text-sm text-gray-600">Color:</label>
              <input
                type="color"
                value={newCategoryColor}
                onChange={(e) => setNewCategoryColor(e.target.value)}
                className="w-8 h-8 border border-gray-300 rounded cursor-pointer"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Create
            </button>
          </div>
        </form>
      )}

      <select
        id="category"
        value={selectedCategoryId || ''}
        onChange={(e) => onSelectCategory(e.target.value || null)}
        className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
      >
        <option value="">No category</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CategorySelector;