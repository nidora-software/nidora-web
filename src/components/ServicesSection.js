/* ServicesSection.js */
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCode } from '@fortawesome/free-solid-svg-icons'

function ServicesSection() {
  return (
    <section id="services" className="content-box services">
      <FontAwesomeIcon icon={faCode} size='4x' />
      <h2>Our Services</h2>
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