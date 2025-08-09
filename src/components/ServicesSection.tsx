/* ServicesSection.tsx */
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faRobot, 
  faTv, 
  faCubes,
  faCode
} from '@fortawesome/free-solid-svg-icons';
import { faReact, faAndroid, faApple } from '@fortawesome/free-brands-svg-icons';
import ServicesParticles from './ServicesParticles';

const ServicesSection: React.FC = () => {
  const services = [
    { name: 'iOS', icon: faApple, className: 'service-ios' },
    { name: 'Android', icon: faAndroid, className: 'service-android' },
    { name: 'tvOS', icon: faTv, className: 'service-tvos' },
    { name: 'Development', icon: faCode, className: 'service-consultation center-hex' },
    { name: 'React', icon: faReact, className: 'service-react' },
    { name: 'AI', icon: faRobot, className: 'service-ai' },
    { name: 'Blockchain', icon: faCubes, className: 'service-blockchain' }
  ];

  return (
    <section id="services" className="section services-section">
      <ServicesParticles />
      <div className="section-content">
        <h2>Services</h2>
        <div className="honeycomb-container">
          <ul className="honeycomb">
            {services.map((service, index) => (
              <li key={index} className={`hexagon ${service.className}`}>
                <FontAwesomeIcon icon={service.icon} className="service-icon" />
                <span className="service-name">{service.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;