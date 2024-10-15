
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import Footer from './components/Footer';
import ContactSection from './components/ContactSection';

function App() {
  return (
    <div className="App">
      <Navbar />
      <div className="content">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ContactSection />
      </div>
      <Footer />
    </div>
  );
}

export default App;
