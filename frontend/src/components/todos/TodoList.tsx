import React, { useState, useEffect } from 'react';
import { Todo } from '../../types';
import TodoItem from './TodoItem';
import TodoFilters from './TodoFilters';
import TodoSortControls from './TodoSortControls';

interface TodoListProps {
  todos: Todo[];
  onUpdateTodo: (id: string, updatedData: Partial<Todo>) => void;
  onDeleteTodo: (id: string) => void;
}

const TodoList: React.FC<TodoListProps> = ({ todos, onUpdateTodo, onDeleteTodo }) => {
  const [filteredTodos, setFilteredTodos] = useState<Todo[]>([]);
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [priorityFilter, setPriorityFilter] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'created_at' | 'due_date' | 'priority' | 'title'>('created_at');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Apply filters and sorting
  useEffect(() => {
    let result = [...todos];

    // Apply filters
    if (statusFilter) {
      // Convert status filter to is_completed check
      if (statusFilter === 'completed') {
        result = result.filter(todo => todo.is_completed);
      } else if (statusFilter === 'pending') {
        result = result.filter(todo => !todo.is_completed && todo.status !== 'in_progress');
      } else if (statusFilter === 'in_progress') {
        result = result.filter(todo => todo.status === 'in_progress');
      } else {
        // For other statuses, match all todos
        result = result.filter(todo => true);
      }
    }
    if (priorityFilter) {
      result = result.filter(todo => todo.priority === priorityFilter);
    }
    if (categoryFilter) {
      if (categoryFilter === 'uncategorized') {
        result = result.filter(todo => !todo.category_id);
      } else {
        result = result.filter(todo => todo.category_id === categoryFilter);
      }
    }

    // Apply sorting
    result.sort((a, b) => {
      let aValue: any, bValue: any;

      switch (sortBy) {
        case 'created_at':
          aValue = new Date(a.created_at).getTime();
          bValue = new Date(b.created_at).getTime();
          break;
        case 'due_date':
          aValue = a.due_date ? new Date(a.due_date).getTime() : Infinity;
          bValue = b.due_date ? new Date(b.due_date).getTime() : Infinity;
          break;
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          aValue = priorityOrder[a.priority as keyof typeof priorityOrder];
          bValue = priorityOrder[b.priority as keyof typeof priorityOrder];
          break;
        case 'title':
          aValue = a.title.toLowerCase();
          bValue = b.title.toLowerCase();
          break;
        default:
          aValue = a.created_at;
          bValue = b.created_at;
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    setFilteredTodos(result);
  }, [todos, statusFilter, priorityFilter, categoryFilter, sortBy, sortOrder]);

  if (todos.length === 0) {
    return (
      <div className="text-center py-12">
        <svg
          className="mx-auto h-12 w-12 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
          />
        </svg>
        <h3 className="mt-2 text-sm font-medium text-gray-900">No todos</h3>
        <p className="mt-1 text-sm text-gray-500">Get started by creating a new todo.</p>
      </div>
    );
  }

  // Helper function to get status from todo
  const getStatus = (todo: Todo) => todo.status || (todo.is_completed ? 'completed' : 'pending');

  // Group filtered todos by status
  const pendingTodos = filteredTodos.filter(todo => getStatus(todo) === 'pending');
  const inProgressTodos = filteredTodos.filter(todo => getStatus(todo) === 'in_progress');
  const completedTodos = filteredTodos.filter(todo => getStatus(todo) === 'completed');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <TodoFilters
          statusFilter={statusFilter}
          priorityFilter={priorityFilter}
          categoryFilter={categoryFilter}
          onStatusChange={setStatusFilter}
          onPriorityChange={setPriorityFilter}
          onCategoryChange={setCategoryFilter}
        />
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-900 mb-3">Sort</h3>
          <TodoSortControls
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSortChange={(newSortBy, newSortOrder) => {
              setSortBy(newSortBy);
              setSortOrder(newSortOrder);
            }}
          />
        </div>
      </div>

      <div className="text-sm text-gray-500">
        Showing {filteredTodos.length} of {todos.length} todos
        {statusFilter || priorityFilter || categoryFilter ? (
          <button
            onClick={() => {
              setStatusFilter(null);
              setPriorityFilter(null);
              setCategoryFilter(null);
            }}
            className="ml-2 text-indigo-600 hover:text-indigo-900"
          >
            Clear filters
          </button>
        ) : null}
      </div>

      <div className="space-y-6">
        {pendingTodos.length > 0 && (
          <div>
            <h2 className="text-lg font-medium text-gray-900 mb-4">Pending ({pendingTodos.length})</h2>
            <ul className="space-y-4">
              {pendingTodos.map(todo => (
                <li key={todo.id}>
                  <TodoItem
                    todo={todo}
                    onUpdate={onUpdateTodo}
                    onDelete={onDeleteTodo}
                  />
                </li>
              ))}
            </ul>
          </div>
        )}

        {inProgressTodos.length > 0 && (
          <div>
            <h2 className="text-lg font-medium text-gray-900 mb-4">In Progress ({inProgressTodos.length})</h2>
            <ul className="space-y-4">
              {inProgressTodos.map(todo => (
                <li key={todo.id}>
                  <TodoItem
                    todo={todo}
                    onUpdate={onUpdateTodo}
                    onDelete={onDeleteTodo}
                  />
                </li>
              ))}
            </ul>
          </div>
        )}

        {completedTodos.length > 0 && (
          <div>
            <h2 className="text-lg font-medium text-gray-900 mb-4">Completed ({completedTodos.length})</h2>
            <ul className="space-y-4">
              {completedTodos.map(todo => (
                <li key={todo.id}>
                  <TodoItem
                    todo={todo}
                    onUpdate={onUpdateTodo}
                    onDelete={onDeleteTodo}
                  />
                </li>
              ))}
            </ul>
          </div>
        )}

        {filteredTodos.length === 0 && todos.length > 0 && (
          <div className="text-center py-12">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No todos match your filters</h3>
            <p className="mt-1 text-sm text-gray-500">Try changing your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoList;