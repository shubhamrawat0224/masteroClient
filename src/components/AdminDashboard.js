import React, { useState, useEffect, useCallback } from "react";
import { useAuth } from "../context/AuthContext";
import { api } from "../api";
import TaskTable from "./TaskTable";
import "./Dashboard.css";

const AdminDashboard = () => {
  const { token } = useAuth();
  const [employees, setEmployees] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    assigned_to: "",
    status: "pending",
    due_date: "",
  });
  const [error, setError] = useState("");

  const fetchData = useCallback(async () => {
    try {
      const [usersRes, tasksRes] = await Promise.all([
        api.getUsers(token),
        api.getTasks(token),
      ]);
      setEmployees(usersRes.users);
      setTasks(tasksRes.tasks);
    } catch (err) {
      setError("Failed to load data");
    }
  }, [token]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      await api.createTask(token, newTask);
      setNewTask({
        title: "",
        description: "",
        assigned_to: "",
        status: "pending",
        due_date: "",
      });
      fetchData();
    } catch (err) {
      setError("Failed to create task");
    }
  };

  return (
    <div className="dashboard">
      <h1>Admin Dashboard</h1>
      {error && <p className="error-msg">{error}</p>}

      <div className="card">
        <h2>Employees</h2>
        <div className="employee-list">
          {employees.map((emp) => (
            <div key={emp.id} className="employee-card">
              <h3>{emp.name}</h3>
              <p>{emp.email}</p>
              <p>Role: {emp.role}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h2>Create New Task</h2>
        <form onSubmit={handleCreateTask}>
          <div className="form-row">
            <div className="form-group">
              <label>Title:</label>
              <input
                type="text"
                value={newTask.title}
                onChange={(e) =>
                  setNewTask({ ...newTask, title: e.target.value })
                }
                required
              />
            </div>
            <div className="form-group">
              <label>Description:</label>
              <input
                type="text"
                value={newTask.description}
                onChange={(e) =>
                  setNewTask({ ...newTask, description: e.target.value })
                }
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Assign to:</label>
              <select
                value={newTask.assigned_to}
                onChange={(e) =>
                  setNewTask({ ...newTask, assigned_to: e.target.value })
                }
              >
                <option value="">Select employee</option>
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Status:</label>
              <select
                value={newTask.status}
                onChange={(e) =>
                  setNewTask({ ...newTask, status: e.target.value })
                }
              >
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div className="form-group">
              <label>Due Date:</label>
              <input
                type="date"
                value={newTask.due_date}
                onChange={(e) =>
                  setNewTask({ ...newTask, due_date: e.target.value })
                }
              />
            </div>
          </div>
          <button type="submit" className="btn">
            Create Task
          </button>
        </form>
      </div>

      <div className="card">
        <h2>All Tasks</h2>
        <TaskTable tasks={tasks} onUpdate={fetchData} />
      </div>
    </div>
  );
};

export default AdminDashboard;
