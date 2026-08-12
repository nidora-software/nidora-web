import React from 'react';
import aptapLogo from '../assets/images/aptap.png';
import devsfieldLogo from '../assets/images/devsfield.png';
import daikinLogo from '../assets/images/daikin.png';
import hubxLogo from '../assets/images/hubx.svg';
import bilisimVadisiLogo from '../assets/images/bilisimvadisi.svg';
import melettoLogo from '../assets/images/meletto.png';
import { useLanguage } from '../i18n/LanguageContext';

const ReferencesSection: React.FC = () => {
  const { t } = useLanguage();

  const references = [
    {
      name: 'Bilişim Vadisi',
      className: 'reference-bilisimvadisi',
      logo: bilisimVadisiLogo,
      url: 'https://bilisimvadisi.com.tr'
    },
    {
      name: 'ApTap',
      className: 'reference-aptap',
      logo: aptapLogo,
      url: 'https://aptap.co.uk'
    },
    {
      name: 'Meletto',
      className: 'reference-meletto',
      logo: melettoLogo,
      url: 'https://meletto.co'
    },
    {
      name: 'HubX',
      className: 'reference-hubx',
      logo: hubxLogo,
      url: 'https://hubx.co'
    },
    {
      name: 'Devsfield',
      className: 'reference-devsfield',
      logo: devsfieldLogo,
      url: 'https://devsfield.com'
    },
    {
      name: 'Daikin',
      className: 'reference-daikin',
      logo: daikinLogo,
      url: 'https://www.daikin.com'
    }
  ];

  return (
    <section id="references" className="section references-section">
      <div className="section-content">
        <h2>{t.references.heading}</h2>
        <div className="references-grid">
          {references.map((reference, index) => (
            reference.url ? (
              <a
                key={index}
                href={reference.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`reference-card ${reference.className}`}
              >
                {reference.logo ? (
                  <img src={reference.logo} alt={reference.name} className="reference-logo" />
                ) : (
                  <div className="reference-name">{reference.name}</div>
                )}
              </a>
            ) : (
              <div key={index} className={`reference-card ${reference.className}`}>
                {reference.logo ? (
                  <img src={reference.logo} alt={reference.name} className="reference-logo" />
                ) : (
                  <div className="reference-name">{reference.name}</div>
                )}
              </div>
            )
          ))}
        </div>
      </div>
    </section>
  );
}

export default ReferencesSection;
