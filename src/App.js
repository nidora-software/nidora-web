import React from 'react';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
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
  }, []);
  return (
    <div className="App">
      <Navbar />
      <Banner />
      <div className="content">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ContactSection db={db} />
      </div>
      <Footer />
    </div>
  );
}

export default App;
