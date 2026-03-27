import React, { lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import HomeSection from './components/HomeSection';

const AboutSection = lazy(() => import('./components/AboutSection'));
const ServicesSection = lazy(() => import('./components/ServicesSection'));
const ReferencesSection = lazy(() => import('./components/ReferencesSection'));
const ContactSection = lazy(() => import('./components/ContactSection'));
const Footer = lazy(() => import('./components/Footer'));

function App() {
  React.useEffect(() => {
    // Function to handle the scrolling when a hash is detected
    const handleHashChange = () => {
      const hash = window.location.hash;

      // Check if there's a hash in the URL
      if (hash) {
        const element = document.querySelector(hash);

        if (element) {
          // Scroll to the section smoothly
          element.scrollIntoView({ behavior: 'smooth' });

          // Optionally, focus the element (for accessibility or highlighting)
          (element as HTMLElement).focus();
        }
      }
    };

    // Run on mount to handle hash when page loads
    handleHashChange();

    // Optionally, add an event listener to handle in-page hash changes
    window.addEventListener('hashchange', handleHashChange);

    // Cleanup event listener when component unmounts
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };

  }, []);


  return (
    <div className="App">
      <Navbar />
      <div className="content">
        <HomeSection />
        <Suspense fallback={null}>
          <AboutSection />
          <ServicesSection />
          <ReferencesSection />
          <ContactSection />
        </Suspense>
      </div>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default App;