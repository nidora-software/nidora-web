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
import { useLanguage } from '../i18n/LanguageContext';

const ServicesSection: React.FC = () => {
  const { t } = useLanguage();

  const services = [
    { name: t.services.ios, icon: faApple, className: 'service-ios' },
    { name: t.services.android, icon: faAndroid, className: 'service-android' },
    { name: t.services.tvos, icon: faTv, className: 'service-tvos' },
    { name: t.services.development, icon: faCode, className: 'service-consultation center-hex' },
    { name: t.services.react, icon: faReact, className: 'service-react' },
    { name: t.services.ai, icon: faRobot, className: 'service-ai' },
    { name: t.services.blockchain, icon: faCubes, className: 'service-blockchain' }
  ];

  return (
    <section id="services" className="section services-section">
      <ServicesParticles />
      <div className="section-content">
        <h2>{t.services.heading}</h2>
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
