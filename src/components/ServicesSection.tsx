/* ServicesSection.tsx */
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCode } from '@fortawesome/free-solid-svg-icons';

const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="content-box services">
      <h2><FontAwesomeIcon icon={faCode} />&nbsp;Services</h2>
      <ul>
        <li>iOS Development</li>
        <br />
        <li>Android Development</li>
        <br />
        <li>tvOS Development</li>
        <br />
        <li>React Native Development</li>
        <br />
        <li>AI Services</li>
        <br />
        <li>Blockchain Development</li>
        <br />
        <li>Consultation Services</li>
      </ul>
    </section>
  );
}

export default ServicesSection;