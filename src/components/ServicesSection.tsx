/* ServicesSection.tsx */
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import {
  faBolt,
  faBrain,
  faChartLine,
  faCloud,
  faCompress,
  faCubes,
  faDatabase,
  faDiagramProject,
  faEye,
  faFilm,
  faGaugeHigh,
  faImages,
  faLayerGroup,
  faMicrochip,
  faNetworkWired,
  faServer,
  faSliders,
  faWandMagicSparkles,
} from '@fortawesome/free-solid-svg-icons';
import { faReact } from '@fortawesome/free-brands-svg-icons';
import ServicesParticles from './ServicesParticles';
import { useLanguage } from '../i18n/LanguageContext';

interface ServiceCell {
  key: keyof ReturnType<typeof useLanguage>['t']['services']['items'];
  icon: IconDefinition;
  /**
   * Position on a flat-top hex grid, in half-steps from the centre: `col` is
   * counted in 3/4 hex widths, `row` in half hex heights. Ring 1 sits one step
   * out, ring 2 two steps — which is what gives the comb its second level.
   */
  col: number;
  row: number;
  ring: 0 | 1 | 2;
  /** Hue for the cell's gradient, so colour is data rather than a CSS class. */
  hue: number;
}

const services: ServiceCell[] = [
  // Centre — what the company is.
  { key: 'visualAi', icon: faBrain, col: 0, row: 0, ring: 0, hue: 351 },

  // Ring 1 — the six core offerings.
  { key: 'visualLlms', icon: faEye, col: 0, row: -2, ring: 1, hue: 268 },
  { key: 'inference', icon: faBolt, col: 1, row: -1, ring: 1, hue: 200 },
  { key: 'serving', icon: faServer, col: 1, row: 1, ring: 1, hue: 172 },
  { key: 'generation', icon: faWandMagicSparkles, col: 0, row: 2, ring: 1, hue: 330 },
  { key: 'loraTuning', icon: faSliders, col: -1, row: 1, ring: 1, hue: 42 },
  { key: 'training', icon: faLayerGroup, col: -1, row: -1, ring: 1, hue: 24 },

  // Ring 2 — the stack underneath, mirroring the technologies we run.
  { key: 'frontierModels', icon: faMicrochip, col: 0, row: -4, ring: 2, hue: 286 },
  { key: 'multimodalRag', icon: faCubes, col: 1, row: -3, ring: 2, hue: 250 },
  { key: 'workflows', icon: faDiagramProject, col: 2, row: -2, ring: 2, hue: 214 },
  { key: 'kernels', icon: faGaugeHigh, col: 2, row: 0, ring: 2, hue: 190 },
  { key: 'gpuCloud', icon: faCloud, col: 2, row: 2, ring: 2, hue: 165 },
  { key: 'diffusion', icon: faImages, col: 1, row: 3, ring: 2, hue: 320 },
  { key: 'videoPipelines', icon: faFilm, col: 0, row: 4, ring: 2, hue: 340 },
  { key: 'quantisation', icon: faCompress, col: -1, row: 3, ring: 2, hue: 10 },
  { key: 'distributed', icon: faNetworkWired, col: -2, row: 2, ring: 2, hue: 32 },
  { key: 'datasets', icon: faDatabase, col: -2, row: 0, ring: 2, hue: 48 },
  { key: 'evaluation', icon: faChartLine, col: -2, row: -2, ring: 2, hue: 96 },
  { key: 'apps', icon: faReact, col: -1, row: -3, ring: 2, hue: 132 },
];

const ServicesSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="services" className="section services-section">
      <ServicesParticles />
      <div className="section-content">
        <h2>{t.services.heading}</h2>
        <div className="honeycomb-container">
          <ul className="honeycomb">
            {services.map((service) => (
              <li
                key={service.key}
                className={`hexagon hexagon-ring-${service.ring}`}
                style={
                  {
                    '--hex-col': service.col,
                    '--hex-row': service.row,
                    '--hex-hue': service.hue,
                  } as React.CSSProperties
                }
              >
                <FontAwesomeIcon icon={service.icon} className="service-icon" />
                <span className="service-name">{t.services.items[service.key]}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Narrow screens can't carry nineteen readable hexes, so the outer ring
            falls back to a plain list rather than disappearing. */}
        <ul className="services-stack-list" aria-label={t.services.heading}>
          {services
            .filter((service) => service.ring === 2)
            .map((service) => (
              <li key={service.key} style={{ '--hex-hue': service.hue } as React.CSSProperties}>
                <FontAwesomeIcon icon={service.icon} />
                {t.services.items[service.key]}
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
};

export default ServicesSection;
