import React, { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("system");

  // Update theme dynamically
  const applyTheme = (newTheme) => {
    const root = document.documentElement;
    const themes = ["light", "dark"];

    if (themes.includes(newTheme)) {
      root.classList.remove(...themes);
      root.classList.add(newTheme);
    } else {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      root.classList.remove(...themes);
      root.classList.add(systemTheme);
    }

    setTheme(newTheme);
  };

  // Persist user preference
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "system";
    if (savedTheme === "system") {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      const systemTheme = mediaQuery.matches ? "dark" : "light";
      applyTheme(systemTheme);
    } else {
      applyTheme(savedTheme);
    }
  }, []);

  // Listen for system preference changes
  useEffect(() => {
    if (theme === "system") {
      const listener = (e) => {
        const systemTheme = e.matches ? "dark" : "light";
        applyTheme(systemTheme);
      };
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      mediaQuery.addEventListener("change", listener);

      return () => mediaQuery.removeEventListener("change", listener);
    }
  }, [theme]);

  const toggleTheme = (newTheme) => {
    localStorage.setItem("theme", newTheme);
    applyTheme(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
