/* Navbar.js */
import React from 'react';
import logo from '../assets/images/logo.png';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo"><img src={logo} alt="logo" width={72} height={72} /></div>
      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;