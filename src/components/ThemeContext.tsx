import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Theme = "light" | "dark" | "system";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: (newTheme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>("system");

  // Update theme dynamically
  const applyTheme = (newTheme: Theme) => {
    const root = document.documentElement;
    const themes: Theme[] = ["light", "dark"];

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

  // Apply theme immediately on mount before render
  useEffect(() => {
    // Apply theme synchronously on mount to prevent flash
    const savedTheme = (localStorage.getItem("theme") as Theme) || "system";
    const root = document.documentElement;
    const themes: Theme[] = ["light", "dark"];
    
    if (savedTheme === "system") {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      root.classList.remove(...themes);
      root.classList.add(systemTheme);
      setTheme("system");
    } else if (themes.includes(savedTheme)) {
      root.classList.remove(...themes);
      root.classList.add(savedTheme);
      setTheme(savedTheme);
    }
  }, []);

  // Listen for system preference changes
  useEffect(() => {
    if (theme === "system") {
      const listener = (e: MediaQueryListEvent) => {
        const systemTheme = e.matches ? "dark" : "light";
        applyTheme(systemTheme);
      };
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      mediaQuery.addEventListener("change", listener);

      return () => mediaQuery.removeEventListener("change", listener);
    }
  }, [theme]);

  const toggleTheme = (newTheme: Theme) => {
    localStorage.setItem("theme", newTheme);
    applyTheme(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};