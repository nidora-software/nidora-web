import React, { useEffect, useMemo, useState } from 'react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import type { Container, ISourceOptions } from '@tsparticles/engine';
import { useTheme } from './ThemeContext';

const ServicesParticles: React.FC = () => {
  const { theme } = useTheme();
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const particlesLoaded = async (container?: Container) => {
    console.log('Services particles loaded', container);
  };

  const particlesOptions: ISourceOptions = useMemo(() => ({
    fullScreen: false,
    background: {
      color: {
        value: 'transparent',
      },
    },
    fpsLimit: 60,
    interactivity: {
      events: {
        onClick: {
          enable: true,
          mode: 'push',
        },
        onHover: {
          enable: true,
          mode: 'grab',
        },
      },
      modes: {
        push: {
          quantity: 4,
        },
        grab: {
          distance: 150,
          links: {
            opacity: 0.5,
            color: theme === 'dark' ? '#ffffff' : '#000000',
          },
        },
      },
    },
    particles: {
      color: {
        value: theme === 'dark' ? '#ffffff' : '#000000',
      },
      links: {
        color: theme === 'dark' ? '#ffffff' : '#000000',
        distance: 150,
        enable: false,
        opacity: 0.05,
        width: 1,
      },
      move: {
        direction: 'none',
        enable: true,
        outModes: {
          default: 'out',
        },
        random: false,
        speed: 1,
        straight: false,
        attract: {
          enable: true,
          rotateX: 600,
          rotateY: 1200,
        },
      },
      number: {
        density: {
          enable: true,
          area: 400,
        },
        value: 150,
      },
      opacity: {
        value: { min: 0.1, max: 0.4 },
        animation: {
          enable: true,
          speed: 1,
          minimumValue: 0.05,
          sync: false,
        },
      },
      shape: {
        type: ['circle', 'triangle', 'polygon'],
        options: {
          polygon: {
            sides: 5,
          },
        },
      },
      size: {
        value: { min: 0.5, max: 2 },
        animation: {
          enable: true,
          speed: 3,
          minimumValue: 0.3,
          sync: false,
        },
      },
      rotate: {
        value: 0,
        random: true,
        direction: 'clockwise',
        animation: {
          enable: true,
          speed: 5,
          sync: false,
        },
      },
    },
    detectRetina: true,
  }), [theme]);

  if (init) {
    return (
      <Particles
        id="services-particles"
        className="services-particles"
        particlesLoaded={particlesLoaded}
        options={particlesOptions}
      />
    );
  }

  return <></>;
};

export default ServicesParticles;