/* AboutSection.tsx */
import React from 'react';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="section">
      <div className="section-content">
        <h2>About Us</h2>
        <p>
          Nidora Software is a passionate team of experienced developers, designers, and innovators 
          dedicated to crafting exceptional digital experiences. Founded with a vision to bridge the 
          gap between technology and business success, we specialize in creating custom software 
          solutions that drive growth and efficiency.
        </p>
        <p>
          With expertise spanning mobile development, web applications, AI integration, and blockchain 
          technology, we bring a comprehensive approach to every project. Our commitment to quality, 
          innovation, and client satisfaction has made us a trusted partner for businesses of all sizes.
        </p>
        <p>
          At Nidora, we don't just build software – we build lasting partnerships and solutions that 
          evolve with your business needs. Let us help you navigate the digital transformation journey 
          with confidence and expertise.
        </p>
      </div>
    </section>
  );
}

export default AboutSection;