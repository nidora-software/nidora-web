/* Navbar.tsx */
import React from "react";
import logo from "../assets/images/logo.png";
import TypingAnimation from "./TypingAnimation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "../i18n/LanguageContext";

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const { t } = useLanguage();

  React.useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 50;
      setIsScrolled(scrolled);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.history.pushState(null, '', '#home');
    setIsMobileMenuOpen(false);
  };

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <nav className={`navbar ${isScrolled ? "navbar-scrolled" : ""}`}>
        <div className="navbar-content">
          <div className="logo">
            <img src={logo} alt="logo" width={56} height={56} />
            <TypingAnimation text="nidora.dev" caretInitialPosition={18} />
          </div>
          <div className="nav-actions">
            <ul className="nav-links">
              <li>
                <a href="#home" onClick={scrollToTop}>{t.nav.home}</a>
              </li>
              <li>
                <a href="#about">{t.nav.about}</a>
              </li>
              <li>
                <a href="#services">{t.nav.services}</a>
              </li>
              <li>
                <a href="#references">{t.nav.references}</a>
              </li>
              <li>
                <a href="#contact">{t.nav.contact}</a>
              </li>
            </ul>
            <button
              className="hamburger-menu"
              onClick={toggleMobileMenu}
              aria-label="Toggle mobile menu"
              aria-expanded={isMobileMenuOpen}
            >
              <FontAwesomeIcon icon={isMobileMenuOpen ? faXmark : faBars} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu-overlay ${isMobileMenuOpen ? "open" : ""}`}>
        <ul className="mobile-nav-links">
          <li>
            <a href="#home" onClick={scrollToTop}>{t.nav.home}</a>
          </li>
          <li>
            <a href="#about" onClick={handleNavClick}>{t.nav.about}</a>
          </li>
          <li>
            <a href="#services" onClick={handleNavClick}>{t.nav.services}</a>
          </li>
          <li>
            <a href="#references" onClick={handleNavClick}>{t.nav.references}</a>
          </li>
          <li>
            <a href="#contact" onClick={handleNavClick}>{t.nav.contact}</a>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Navbar;
