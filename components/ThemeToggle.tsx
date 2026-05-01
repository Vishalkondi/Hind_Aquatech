"use client";

import { useTheme } from "./ThemeProvider";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="flex items-center gap-2 px-3 py-2 rounded-lg 
                 border border-gray-300 bg-white text-gray-800 
                 hover:bg-gray-100 transition shadow-sm"
    >
      {theme === "light" ? (
        <>
          <Moon size={16} />
          <span className="text-sm">Dark</span>
        </>
      ) : (
        <>
          <Sun size={16} />
          <span className="text-sm">Light</span>
        </>
      )}
    </button>
  );
}