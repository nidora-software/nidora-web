/* Footer.tsx */
import React from 'react';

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
        <p>
          Contact us at: <a href="mailto:info@nidora.dev" style={{ color: 'inherit', textDecoration: 'underline' }}>info@nidora.dev</a>
        </p>
        <div className="copyright">
          <p>&copy; {new Date().getFullYear()} Nidora Software. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;