/* Navbar.tsx */
import React from 'react';
import logo from '../assets/images/logo.png';
import TypingAnimation from './TypingAnimation';
import ThemeSwitcher from './ThemeSwitcher';

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="logo">
          <img src={logo} alt="logo" width={64} height={64} />
          <TypingAnimation text="nidora.dev" caretInitialPosition={18} />
        </div>
        <ThemeSwitcher />
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;