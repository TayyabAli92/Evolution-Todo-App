"use client";

import { useState, useEffect } from "react";
import { apiClient } from "@/lib/api-client";
import { TaskRead } from "@/types/task";
import TaskEditForm from "./task-edit-form";
import { getErrorMessage } from "@/lib/error-utils";

interface TaskListProps {}

export default function TaskList({}: TaskListProps) {
  const [tasks, setTasks] = useState<TaskRead[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      // Use the session user ID to construct the proper API path
      // In a real implementation, we'd get this from the session
      const userId = "current_user"; // Placeholder - would come from session
      const data = await apiClient.get<TaskRead[]>(`/api/v1/${userId}/tasks`);
      setTasks(data);
    } catch (error) {
      console.error("Failed to fetch tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleTaskComplete = async (taskId: string) => {
    try {
      // Use the session user ID to construct the proper API path
      const userId = "current_user"; // Placeholder - would come from session
      await apiClient.patch(`/api/v1/${userId}/tasks/${taskId}/complete`, {});
      // Refresh the list
      fetchTasks();
    } catch (error) {
      console.error("Failed to complete task:", error);
    }
  };

  const handleTaskDelete = async (taskId: string) => {
    try {
      // Use the session user ID to construct the proper API path
      const userId = "current_user"; // Placeholder - would come from session
      await apiClient.delete(`/api/v1/${userId}/tasks/${taskId}`);
      // Refresh the list
      fetchTasks();
    } catch (error) {
      console.error("Failed to delete task:", error);
    }
  };

  if (loading) {
    return <div>Loading tasks...</div>;
  }

  return (
    <div>
      <h2>Your Tasks</h2>
      {tasks.length === 0 ? (
        <p>No tasks yet. Create your first task!</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {tasks.map((task) => (
            <li
              key={task.id}
              style={{
                border: "1px solid #ccc",
                padding: "12px",
                margin: "8px 0",
                borderRadius: "4px"
              }}
            >
              {editingTaskId === task.id ? (
                <TaskEditForm
                  task={task}
                  onClose={() => setEditingTaskId(null)}
                  onSave={() => {
                    setEditingTaskId(null);
                    fetchTasks(); // Refresh after save
                  }}
                />
              ) : (
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <h3 style={{ margin: 0, textDecoration: task.is_complete ? "line-through" : "none" }}>
                        {task.title}
                      </h3>
                      {task.description && <p style={{ margin: "4px 0" }}>{task.description}</p>}
                      {task.priority && (
                        <span
                          style={{
                            display: "inline-block",
                            padding: "2px 6px",
                            borderRadius: "4px",
                            fontSize: "0.8em",
                            backgroundColor: task.priority === "High" ? "#ffcccc" :
                                           task.priority === "Medium" ? "#ffffcc" : "#ccffcc"
                          }}
                        >
                          {task.priority}
                        </span>
                      )}
                    </div>
                    <div>
                      <button
                        onClick={() => setEditingTaskId(task.id)}
                        style={{ marginRight: "8px" }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleTaskComplete(task.id)}
                        style={{
                          marginRight: "8px",
                          backgroundColor: task.is_complete ? "#cccccc" : "#aaffaa"
                        }}
                      >
                        {task.is_complete ? "Undo" : "Complete"}
                      </button>
                      <button
                        onClick={() => handleTaskDelete(task.id)}
                        style={{ backgroundColor: "#ffcccc" }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                  {task.due_at && (
                    <small>Due: {new Date(task.due_at).toLocaleDateString()}</small>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}