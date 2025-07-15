/* Footer.tsx */
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} Nidora Software. All rights reserved.</p>
    </footer>
  );
}

export default Footer;