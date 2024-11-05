/* HeroSection.js */
import React from 'react';
import TypingAnimation from './TypingAnimation';

function HeroSection() {
  return (
    <section id="home" className="hero">
      <TypingAnimation text="nidora.dev" />
      <p>We provide the best solutions for your business needs.</p>
    </section>
  );
}

export default HeroSection;