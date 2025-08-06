/* ServicesSection.tsx */
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faCode, 
  faMobileAlt, 
  faRobot, 
  faTv, 
  faCubes,
  faLightbulb
} from '@fortawesome/free-solid-svg-icons';
import { faReact, faAndroid, faApple } from '@fortawesome/free-brands-svg-icons';
import ServicesParticles from './ServicesParticles';

const ServicesSection: React.FC = () => {
  const services = [
    { name: 'iOS\nDevelopment', icon: faApple, className: 'service-ios' },
    { name: 'Android\nDevelopment', icon: faAndroid, className: 'service-android' },
    { name: 'tvOS\nDevelopment', icon: faTv, className: 'service-tvos' },
    { name: 'React Native\nDevelopment', icon: faReact, className: 'service-react' },
    { name: 'AI\nServices', icon: faRobot, className: 'service-ai' },
    { name: 'Blockchain\nDevelopment', icon: faCubes, className: 'service-blockchain' },
    { name: 'Consultation\nServices', icon: faLightbulb, className: 'service-consultation' }
  ];

  return (
    <section id="services" className="section services-section">
      <ServicesParticles />
      <div className="section-content">
        <h2><FontAwesomeIcon icon={faCode} /> Services</h2>
        <ul>
          {services.map((service, index) => (
            <li key={index} className={service.className}>
              <FontAwesomeIcon icon={service.icon} className="service-icon" />
              <span className="service-name">{service.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default ServicesSection;