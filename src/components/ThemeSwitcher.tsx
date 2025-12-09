import React, { useEffect, useState } from "react";
import { useTheme } from "./ThemeContext";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSun, faMoon } from '@fortawesome/free-solid-svg-icons';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';

const ThemeSwitcher: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [themeIcon, setThemeIcon] = useState<IconDefinition>(faSun);

  useEffect(() => {
    if (theme === "light") {
      setThemeIcon(faMoon);
    } else if (theme === "dark") {
      setThemeIcon(faSun);
    } else {
      // For "system" theme, check actual system preference
      const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      setThemeIcon(isDark ? faSun : faMoon);
    }
  }, [theme]);

  function _toggleTheme(): void {
    if (theme === "light") {
      toggleTheme("dark");
    } else if (theme === "dark") {
      toggleTheme("light");
    } else {
      // For "system" theme, toggle based on current system preference
      const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      toggleTheme(isDark ? "light" : "dark");
    }
  }

  return (
    <button className='icon-button theme-switcher' onClick={() => _toggleTheme()}>
      <FontAwesomeIcon icon={themeIcon} className={`theme-icon ${theme === 'light' ? 'light-icon' : 'dark-icon'}`} />
    </button>
  );
};

export default ThemeSwitcher;