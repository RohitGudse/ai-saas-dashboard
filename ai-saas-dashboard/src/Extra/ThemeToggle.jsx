
import React, { useState } from "react";

const ThemeToggle = () => {
  const [darkMode, setDarkMode] = useState(false);

  const handleThemeChange = () => {
    setDarkMode((prevMode) => !prevMode);
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      <div className="text-center p-8 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold mb-4">
          {darkMode ? "Dark Mode" : "Light Mode"}
        </h2>

        <button
          onClick={handleThemeChange}
          className="px-6 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
        >
          {darkMode ? "Switch to Light" : "Switch to Dark"}
        </button>
      </div>
    </div>
  );
};

export default ThemeToggle;
