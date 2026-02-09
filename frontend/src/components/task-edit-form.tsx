"use client";

import { useState } from "react";
import { apiClient } from "@/lib/api-client";
import { TaskRead, TaskUpdate } from "@/types/task";
import { getErrorMessage } from "@/lib/error-utils";

interface TaskEditFormProps {
  task: TaskRead;
  onClose: () => void;
  onSave: () => void;
}

export default function TaskEditForm({ task, onClose, onSave }: TaskEditFormProps) {
  const [formData, setFormData] = useState<TaskUpdate>({
    title: task.title,
    description: task.description,
    is_complete: task.is_complete,
    priority: task.priority,
    category_id: task.category_id,
    due_at: task.due_at,
    recurrence_rule: task.recurrence_rule,
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;

    setFormData(prev => ({
      ...prev,
      [name]: val
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      // Use the session user ID to construct the proper API path
      const userId = "current_user"; // Placeholder - would come from session
      await apiClient.put(`/api/v1/${userId}/tasks/${task.id}`, formData);

      onSave();
    } catch (err) {
      console.error("Failed to update task:", err);
      const errorMessage = getErrorMessage(err);
      setError(errorMessage || "Failed to update task. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h3>Edit Task</h3>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "12px" }}>
          <label htmlFor="title" style={{ display: "block", marginBottom: "4px" }}>
            Title *
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title || ""}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginBottom: "12px" }}>
          <label htmlFor="description" style={{ display: "block", marginBottom: "4px" }}>
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description || ""}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px", minHeight: "60px" }}
          />
        </div>

        <div style={{ marginBottom: "12px" }}>
          <label htmlFor="is_complete" style={{ display: "inline-block", marginRight: "8px" }}>
            Completed
          </label>
          <input
            type="checkbox"
            id="is_complete"
            name="is_complete"
            checked={!!formData.is_complete}
            onChange={(e) => setFormData(prev => ({ ...prev, is_complete: e.target.checked }))}
          />
        </div>

        <div style={{ marginBottom: "12px" }}>
          <label htmlFor="priority" style={{ display: "block", marginBottom: "4px" }}>
            Priority
          </label>
          <select
            id="priority"
            name="priority"
            value={formData.priority || ""}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px" }}
          >
            <option value="">Select priority</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div style={{ marginBottom: "12px" }}>
          <label htmlFor="due_at" style={{ display: "block", marginBottom: "4px" }}>
            Due Date
          </label>
          <input
            type="date"
            id="due_at"
            name="due_at"
            value={formData.due_at?.split('T')[0] || ""}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ display: "flex", gap: "8px", marginTop: "16px" }}>
          <button
            type="submit"
            disabled={submitting}
            style={{
              padding: "8px 16px",
              backgroundColor: submitting ? "#cccccc" : "#007acc",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: submitting ? "not-allowed" : "pointer"
            }}
          >
            {submitting ? "Saving..." : "Save"}
          </button>

          <button
            type="button"
            onClick={onClose}
            style={{
              padding: "8px 16px",
              backgroundColor: "#cccccc",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer"
            }}
          >
            Cancel
          </button>
        </div>

        {error && (
          <div style={{ color: "red", marginTop: "8px" }}>{error}</div>
        )}
      </form>
    </div>
  );
}