import React from "react";
import { useAuth } from "../context/AuthContext";
import "./Layout.css";
import { formatStatus } from "../utils/formatters";

const Layout = ({ children }) => {
  const { user, logout } = useAuth();

  return (
    <div className="layout">
      <header className="header">
        <div className="header-content">
          <h1 className="logo">Master-O</h1>
          <nav className="nav">
            {user ? (
              <>
                <span>
                  Welcome, {user.name} ({formatStatus(user.role)})
                </span>
                <button onClick={logout} className="logout-btn">
                  Logout
                </button>
              </>
            ) : (
              <span>Task Management System</span>
            )}
          </nav>
        </div>
      </header>
      <main className="main-content">{children}</main>
      <footer className="footer">
        <div className="footer-content">
          <p>&copy; 2026 Master-O. All rights reserved.</p>
          <p>Built with React and Express</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
