import React, { useEffect, useState } from "react";
import { useTheme } from "./ThemeContext";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSun, faMoon } from '@fortawesome/free-solid-svg-icons';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';

const ThemeSwitcher: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [themeIcon, setThemeIcon] = useState<IconDefinition>(faSun);

  useEffect(() => {
    switch (theme) {
      case "light":
        setThemeIcon(faMoon);
        break;
      case "dark":
        setThemeIcon(faSun);
        break;
      default:
        break;
    }
  }, [theme]);

  function _toggleTheme(): void {
    switch (theme) {
      case "light":
        toggleTheme("dark");
        break;
      case "dark":
        toggleTheme("light");
        break;
      default:
        break;
    }
  }

  return (
    <div style={{ width: "64px", alignContent: "center" }}>
      <button className='icon-button' onClick={() => _toggleTheme()}>
        <FontAwesomeIcon icon={themeIcon} size='2x' />
      </button>
    </div>
  );
};

export default ThemeSwitcher;