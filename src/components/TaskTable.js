import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { api } from "../api";
import "./Dashboard.css";

const TaskTable = ({ tasks, onUpdate }) => {
  const { token } = useAuth();
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  const handleEdit = (task) => {
    setEditingId(task.id);
    setEditData({ ...task });
  };

  const handleSave = async () => {
    try {
      await api.updateTask(token, editingId, editData);
      setEditingId(null);
      onUpdate();
    } catch (err) {
      alert("Update failed");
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
                task.title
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
                task.assigned_name || task.assigned_to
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
                task.status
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
              ) : (
                task.due_date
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
    </table>
  );
};

export default TaskTable;
