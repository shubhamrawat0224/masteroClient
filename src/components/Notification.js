import React from "react";

const Notification = ({
  type = "info",
  message,
  onClose,
  autoClose = true,
}) => {
  React.useEffect(() => {
    if (autoClose) {
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [autoClose, onClose]);

  const typeStyles = {
    info: { background: "#17a2b8", borderLeft: "4px solid #0c5460" },
    success: { background: "#28a745", borderLeft: "4px solid #1e7e34" },
    warning: {
      background: "#ffc107",
      borderLeft: "4px solid #ff9800",
      color: "#333",
    },
    error: { background: "#dc3545", borderLeft: "4px solid #c82333" },
  };
  return (
    <div
      style={{
        position: "fixed",
        top: 20,
        right: 20,
        minWidth: 300,
        maxWidth: 400,
        padding: "1rem",
        borderRadius: "6px",
        color: "white",
        fontSize: "0.95rem",
        boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
        zIndex: 3000,
        animation: "slideIn 0.3s ease-in-out",
        ...typeStyles[type],
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "start",
        }}
      >
        <div>{message}</div>
        <button
          onClick={onClose}
          style={{
            background: "none",
            border: "none",
            color: "inherit",
            fontSize: "1.5rem",
            cursor: "pointer",
            padding: 0,
            marginLeft: "1rem",
          }}
        >
          ×
        </button>
      </div>
      <style>{`
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default Notification;
