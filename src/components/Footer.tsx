/* Footer.tsx */
import React from 'react';
import ThemeSwitcher from './ThemeSwitcher';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-pattern"></div>
      <div className="footer-content">
        <p>
          <strong>Nidora Software</strong>
        </p>
        <p>
          Transforming ideas into powerful digital solutions
        </p>
        <div className="footer-theme-switcher">
          <ThemeSwitcher />
        </div>
        <div className="copyright">
          <p>&copy; {new Date().getFullYear()} Nidora Software. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;