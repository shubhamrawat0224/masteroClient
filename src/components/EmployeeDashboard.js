import React, { useState, useEffect, useCallback } from "react";
import { useAuth } from "../context/AuthContext";
import { api } from "../api";
import "./Dashboard.css";

const EmployeeDashboard = () => {
  const { token, user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");

  const fetchTasks = useCallback(async () => {
    try {
      const res = await api.getUserTasks(token, user.id);
      setTasks(res.tasks);
    } catch (err) {
      setError("Failed to load tasks");
    }
  }, [token, user.id]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await api.updateTask(token, taskId, { status: newStatus });
      fetchTasks();
    } catch (err) {
      setError("Failed to update task");
    }
  };

  return (
    <div className="dashboard">
      <h1>Employee Dashboard</h1>
      {error && <p className="error-msg">{error}</p>}

      <div className="card">
        <h2>Your Tasks</h2>
        {tasks.length === 0 ? (
          <p>No tasks assigned yet.</p>
        ) : (
          <ul className="task-list">
            {tasks.map((task) => (
              <li key={task.id} className="task-item">
                <h3>{task.title}</h3>
                <p>{task.description}</p>
                <p>
                  <strong>Status:</strong> {task.status}
                </p>
                <p>
                  <strong>Due Date:</strong> {task.due_date}
                </p>
                <div>
                  <label>
                    <strong>Update Status:</strong>
                  </label>
                  <select
                    className="status-select"
                    value={task.status}
                    onChange={(e) =>
                      handleStatusChange(task.id, e.target.value)
                    }
                  >
                    <option value="pending">Pending</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default EmployeeDashboard;
