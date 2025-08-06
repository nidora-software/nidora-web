import React, { useEffect, useMemo, useState } from 'react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import type { Container, ISourceOptions } from '@tsparticles/engine';
import { useTheme } from './ThemeContext';

const FooterParticles: React.FC = () => {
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
    console.log('Particles loaded', container);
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
        onHover: {
          enable: true,
          mode: 'connect',
        },
      },
      modes: {
        connect: {
          distance: 80,
          radius: 60,
          links: {
            opacity: 0.5,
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
        distance: 120,
        enable: true,
        opacity: 0.1,
        width: 1,
      },
      move: {
        direction: 'none',
        enable: true,
        outModes: {
          default: 'bounce',
        },
        random: true,
        speed: 0.5,
        straight: false,
      },
      number: {
        density: {
          enable: true,
          area: 800,
        },
        value: 60,
      },
      opacity: {
        value: 0.3,
        animation: {
          enable: true,
          speed: 0.5,
          minimumValue: 0.1,
          sync: false,
        },
      },
      shape: {
        type: 'circle',
      },
      size: {
        value: { min: 1, max: 3 },
        animation: {
          enable: true,
          speed: 2,
          minimumValue: 0.5,
          sync: false,
        },
      },
    },
    detectRetina: true,
  }), [theme]);

  if (init) {
    return (
      <Particles
        id="footer-particles"
        className="footer-particles"
        particlesLoaded={particlesLoaded}
        options={particlesOptions}
      />
    );
  }

  return <></>;
};

export default FooterParticles;