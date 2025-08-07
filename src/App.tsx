import React from 'react';
import Navbar from './components/Navbar';
import HomeSection from './components/HomeSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ReferencesSection from './components/ReferencesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCUv_XddKMRThA_8NZcowIrNp2c_s146oE",
  authDomain: "nidora-web.firebaseapp.com",
  projectId: "nidora-web",
  storageBucket: "nidora-web.appspot.com",
  messagingSenderId: "333137468007",
  appId: "1:333137468007:web:95a29f22c95d15d4b812c2",
  measurementId: "G-JKX9RDE3D6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

function App() {
  // Sign in anonymously when the app loads
  React.useEffect(() => {

    signInAnonymously(auth)
      .then(() => {
        console.log("User signed in anonymously");
      })
      .catch((error) => {
        console.error("Authentication failed:", error);
      });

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
        <AboutSection />
        <ServicesSection />
        <ReferencesSection />
        <ContactSection db={db} />
      </div>
      <Footer />
    </div>
  );
}

export default App;