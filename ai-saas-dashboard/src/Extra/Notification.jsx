
import React, { useState } from "react";

const Notification = ({
  message = "Something happened!",
  type = "success",
}) => {
  const [visible, setVisible] = useState(true);

  const notificationStyles = {
    success: {
      icon: "✓",
      color: "bg-green-100 text-green-700 border-green-500",
      title: "Success",
    },
    error: {
      icon: "✕",
      color: "bg-red-100 text-red-700 border-red-500",
      title: "Error",
    },
    warning: {
      icon: "⚠",
      color: "bg-yellow-100 text-yellow-700 border-yellow-500",
      title: "Warning",
    },
    info: {
      icon: "ℹ",
      color: "bg-blue-100 text-blue-700 border-blue-500",
      title: "Information",
    },
  };

  const currentStyle =
    notificationStyles[type] || notificationStyles.info;

  if (!visible) return null;

  return (
    <div
      className={`flex items-center justify-between gap-4 
        border-l-4 rounded-lg p-4 shadow-md 
        ${currentStyle.color}`}
      role="alert"
    >
      <div className="flex items-center gap-3">
        <span className="text-xl font-bold">
          {currentStyle.icon}
        </span>

        <div>
          <h3 className="font-semibold">
            {currentStyle.title}
          </h3>
          <p className="text-sm">{message}</p>
        </div>
      </div>

      <button
        onClick={() => setVisible(false)}
        className="text-lg font-bold hover:opacity-60"
        aria-label="Close notification"
      >
        ×
      </button>
    </div>
  );
};

export default Notification;
