import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { api } from "../api";
import { formatStatus } from "../utils/formatters";
import "./Dashboard.css";
import Notification from "./Notification";
import Loader from "./Loader";

const TaskTable = ({ tasks, onUpdate }) => {
  const { token } = useAuth();
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const [notification, setNotification] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleEdit = (task) => {
    setEditingId(task.id);
    setEditData({ ...task });
  };

  const handleSave = async () => {
    try {
      const minLoadingTime = new Promise((res) => setTimeout(res, 2000));
      setLoading(true);
      const [regRes] = await Promise.all([
        api.updateTask(token, editingId, editData),
        minLoadingTime,
      ]);
      setEditingId(null);
      setNotification({ type: "info", message: "Task updated successfully!" });
      onUpdate();
    } catch (err) {
      setNotification({ type: "error", message: "Failed to update task." });
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
  };

  return (
    <table className="task-table">
      <thead>
        <tr>
          <th>Title</th>
          <th>Assigned To</th>
          <th>Status</th>
          <th>Due Date</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((task) => (
          <tr key={task.id}>
            <td>
              {editingId === task.id ? (
                <input
                  className="edit-input"
                  value={editData.title || ""}
                  onChange={(e) =>
                    setEditData({ ...editData, title: e.target.value })
                  }
                />
              ) : (
                formatStatus(task.title)
              )}
            </td>
            <td>
              {editingId === task.id ? (
                <input
                  className="edit-input"
                  value={editData.assigned_to || ""}
                  onChange={(e) =>
                    setEditData({ ...editData, assigned_to: e.target.value })
                  }
                />
              ) : (
                task.assignee_name || task.assigned_to
              )}
            </td>
            <td>
              {editingId === task.id ? (
                <select
                  className="edit-select"
                  value={editData.status || ""}
                  onChange={(e) =>
                    setEditData({ ...editData, status: e.target.value })
                  }
                >
                  <option value="pending">Pending</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              ) : (
                formatStatus(task.status)
              )}
            </td>
            <td>
              {editingId === task.id ? (
                <input
                  className="edit-input"
                  type="date"
                  value={editData.due_date || ""}
                  onChange={(e) =>
                    setEditData({ ...editData, due_date: e.target.value })
                  }
                />
              ) : task.due_date ? (
                new Date(task.due_date).toISOString().slice(0, 10)
              ) : (
                ""
              )}
            </td>
            <td>
              {editingId === task.id ? (
                <>
                  <button className="btn-small btn-save" onClick={handleSave}>
                    Save
                  </button>
                  <button
                    className="btn-small btn-cancel"
                    onClick={handleCancel}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  className="btn-small btn-edit"
                  onClick={() => handleEdit(task)}
                >
                  Edit
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
      {loading && <Loader />}
      {notification && (
        <Notification
          type={notification.type}
          message={notification.message}
          onClose={() => setNotification(null)}
        />
      )}
    </table>
  );
};

export default TaskTable;
