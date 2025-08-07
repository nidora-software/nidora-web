/* Navbar.tsx */
import React from "react";
import logo from "../assets/images/logo.png";
import TypingAnimation from "./TypingAnimation";
import ThemeSwitcher from "./ThemeSwitcher";

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 50;
      setIsScrolled(scrolled);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.history.pushState(null, '', '#home');
  };

  return (
    <nav className={`navbar ${isScrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-content">
        <div className="logo">
          <img src={logo} alt="logo" width={56} height={56} />
          <TypingAnimation text="nidora.dev" caretInitialPosition={18} />
        </div>
        <div className="nav-actions">
          <ul className="nav-links">
            <li>
              <a href="#home" onClick={scrollToTop}>Home</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#services">Services</a>
            </li>
            <li>
              <a href="#references">References</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
          <ThemeSwitcher />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
