"use client";

import { useState } from "react";
import { apiClient } from "@/lib/api-client";
import { TaskCreate } from "@/types/task";
import { getErrorMessage } from "@/lib/error-utils";

interface TaskCreateFormProps {}

export default function TaskCreateForm({}: TaskCreateFormProps) {
  const [formData, setFormData] = useState<Omit<TaskCreate, 'is_complete'>>({
    title: "",
    description: "",
    priority: undefined,
    category_id: undefined,
    due_at: undefined,
    recurrence_rule: undefined,
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      // For now, we'll use a placeholder user ID - in a real implementation, we'd get this from session
      const taskData: TaskCreate = {
        ...formData,
        is_complete: false
      };

      // Use the session user ID to construct the proper API path
      const userId = "current_user"; // Placeholder - would come from session
      await apiClient.post(`/api/v1/${userId}/tasks`, taskData);

      // Reset form
      setFormData({
        title: "",
        description: "",
        priority: undefined,
        category_id: undefined,
        due_at: undefined,
        recurrence_rule: undefined,
      });

      // Optionally refresh the task list here
      window.location.reload(); // Simple refresh for now
    } catch (err) {
      console.error("Failed to create task:", err);
      const errorMessage = getErrorMessage(err);
      setError(errorMessage || "Failed to create task. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h2>Create New Task</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "12px" }}>
          <label htmlFor="title" style={{ display: "block", marginBottom: "4px" }}>
            Title *
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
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
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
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
            value={formData.due_at || ""}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          style={{
            padding: "10px 16px",
            backgroundColor: submitting ? "#cccccc" : "#007acc",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: submitting ? "not-allowed" : "pointer"
          }}
        >
          {submitting ? "Creating..." : "Create Task"}
        </button>

        {error && (
          <div style={{ color: "red", marginTop: "8px" }}>{error}</div>
        )}
      </form>
    </div>
  );
}