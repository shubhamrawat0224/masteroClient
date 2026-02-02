import React, { useState, useEffect, useCallback } from "react";
import { useAuth } from "../context/AuthContext";
import { api } from "../api";
import TaskTable from "./TaskTable";
import "./Dashboard.css";
import Notification from "./Notification";
import Loader from "./Loader";
import { formatStatus } from "../utils/formatters";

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
  const [showRegister, setShowRegister] = useState(false);
  const [regForm, setRegForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "employee",
  });
  const [regError, setRegError] = useState("");
  const [regLoading, setRegLoading] = useState(false);
  const [notification, setNotification] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      const [usersRes, tasksRes] = await Promise.all([
        api.getUsers(token),
        api.getTasks(token),
      ]);
      setEmployees(usersRes.users);
      setTasks(tasksRes.tasks);
    } catch (err) {
      setNotification({ type: "error", message: "Failed to load data." });
      setError("Failed to load data");
    }
  }, [token]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleCreateTask = async (e) => {
    e.preventDefault();
    setLoading(true);
    const minLoadTime = new Promise((res) => setTimeout(res, 2000));
    try {
      const [taskRes] = await Promise.all([
        api.createTask(token, newTask),
        minLoadTime,
      ]);
      setLoading(false);
      setNewTask({
        title: "",
        description: "",
        assigned_to: "",
        status: "pending",
        due_date: "",
      });
      setNotification({
        type: "success",
        message: "Task created successfully!",
      });
      fetchData();
    } catch (err) {
      setNotification({ type: "error", message: "Failed to create task." });
      setError("Failed to create task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <h1>Admin Dashboard</h1>

      <div className="card">
        <h2>Employees</h2>
        <div className="employee-list">
          {employees.map((emp) => (
            <div key={emp.id} className="employee-card">
              <h3>{formatStatus(emp.name)}</h3>
              <p>{emp.email}</p>
              <p>Role: {formatStatus(emp.role)}</p>
            </div>
          ))}
        </div>
        <div style={{ position: "relative" }}>
          <button
            className="btn"
            style={{
              position: "absolute",
              right: 12,
              top: 8,
              padding: "6px 10px",
              fontSize: 14,
              marginBottom: 30,
            }}
            onClick={() => {
              setRegError("");
              setRegForm({
                name: "",
                email: "",
                password: "",
                role: "employee",
              });
              setShowRegister(true);
            }}
          >
            + Register
          </button>
        </div>
      </div>

      {showRegister && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 2000,
            padding: 16,
          }}
          onClick={() => setShowRegister(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fff",
              borderRadius: 8,
              width: "100%",
              maxWidth: 520,
              boxShadow: "0 6px 24px rgba(0,0,0,0.2)",
              padding: 20,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 8,
              }}
            >
              <h3 style={{ margin: 0 }}>Register Employee</h3>
            </div>

            {regError && <p className="error-msg">{regError}</p>}

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setRegError("");
                setRegLoading(true);
                const minLoadTime = new Promise((res) => setTimeout(res, 2000));
                try {
                  const [regRes] = await Promise.all([
                    api.register(
                      regForm.name,
                      regForm.email,
                      regForm.password,
                      regForm.role,
                    ),
                    minLoadTime,
                  ]);
                  setShowRegister(false);
                  setRegLoading(false);
                  fetchData();
                  setNotification({
                    type: "success",
                    message: "Employee registered successfully!",
                  });
                } catch (err) {
                  setRegError(`Registration failed: ${err.message}`);
                  setRegLoading(false);
                  setNotification({
                    type: "error",
                    message: "Registration failed. Please try again.",
                  });
                }
              }}
            >
              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                <input
                  placeholder="Name"
                  value={regForm.name}
                  onChange={(e) =>
                    setRegForm({ ...regForm, name: e.target.value })
                  }
                  required
                />
                <input
                  placeholder="Email"
                  type="email"
                  value={regForm.email}
                  onChange={(e) =>
                    setRegForm({ ...regForm, email: e.target.value })
                  }
                  required
                />
                <input
                  placeholder="Password"
                  type="password"
                  value={regForm.password}
                  onChange={(e) =>
                    setRegForm({ ...regForm, password: e.target.value })
                  }
                  required
                />
                <select
                  value={regForm.role}
                  onChange={(e) =>
                    setRegForm({ ...regForm, role: e.target.value })
                  }
                >
                  <option value="employee">Employee</option>
                  <option value="admin">Admin</option>
                </select>

                <div
                  style={{
                    display: "flex",
                    gap: 8,
                    justifyContent: "flex-end",
                    marginTop: 6,
                  }}
                >
                  <button
                    type="button"
                    className="btn"
                    onClick={() => setShowRegister(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn" disabled={regLoading}>
                    {regLoading ? "Registering..." : "Register"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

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
                    {formatStatus(emp.name)}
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
      {notification && (
        <Notification
          type={notification.type}
          message={notification.message}
          onClose={() => setNotification(null)}
          autoClose={true}
        />
      )}
      <Loader isVisible={loading} message="Processing..." />
    </div>
  );
};

export default AdminDashboard;
