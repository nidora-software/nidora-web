/* AboutSection.tsx */
import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

const AboutSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="section">
      <div className="section-content">
        <h2>{t.about.heading}</h2>
        <p>{t.about.p1}</p>
        <p>{t.about.p2}</p>
        <p>{t.about.p3}</p>
      </div>
    </section>
  );
}

export default AboutSection;
