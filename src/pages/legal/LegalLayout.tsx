import React, { lazy, Suspense } from 'react';
import { Link, NavLink } from 'react-router-dom';
import logo from '../../assets/images/logo.png';

const Footer = lazy(() => import('../../components/Footer'));

interface LegalLayoutProps {
  title: string;
  /** Shown under the title: product, owner and the effective date. */
  meta: string;
  children: React.ReactNode;
}

/** Frame for the legal pages: a small header with the site logo and the two page links, the shared footer. */
const LegalLayout: React.FC<LegalLayoutProps> = ({ title, meta, children }) => {
  React.useEffect(() => {
    const previous = document.title;
    document.title = `${title} – War of Elements | Nidora Software`;
    window.scrollTo({ top: 0 });
    return () => { document.title = previous; };
  }, [title]);

  return (
    <div className="App legal-app">
      <header className="legal-header">
        <Link to="/" className="legal-brand" aria-label="nidora.dev home">
          <img src={logo} alt="" width={40} height={40} />
          <span>nidora.dev</span>
        </Link>
        <nav className="legal-nav" aria-label="Legal pages">
          <NavLink to="/woe/privacy">Privacy Policy</NavLink>
          <NavLink to="/woe/terms">Terms of Use</NavLink>
        </nav>
      </header>
      <main className="legal">
        <h1>{title}</h1>
        <p className="legal-meta">{meta}</p>
        {children}
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
};

export default LegalLayout;
