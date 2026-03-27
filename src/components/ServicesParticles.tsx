import React, { useEffect, useMemo, useState, useRef, useCallback } from 'react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import type { Container, ISourceOptions } from '@tsparticles/engine';
import { useTheme } from './ThemeContext';

const ServicesParticles: React.FC = () => {
  const { theme } = useTheme();
  const [init, setInit] = useState(false);
  const containerRef = useRef<Container | undefined>(undefined);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  // Pause particles when section is off-screen
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || !containerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          containerRef.current?.play();
        } else {
          containerRef.current?.pause();
        }
      },
      { threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [init]);

  const particlesLoaded = useCallback(async (container?: Container) => {
    containerRef.current = container;
  }, []);

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  const particlesOptions: ISourceOptions = useMemo(() => ({
    fullScreen: false,
    background: {
      color: {
        value: 'transparent',
      },
    },
    fpsLimit: 30,
    interactivity: {
      events: {
        onHover: {
          enable: !isMobile,
          mode: 'grab',
        },
      },
      modes: {
        grab: {
          distance: 120,
          links: {
            opacity: 0.3,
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
        enable: false,
      },
      move: {
        direction: 'none',
        enable: true,
        outModes: {
          default: 'out',
        },
        random: false,
        speed: 0.6,
        straight: false,
      },
      number: {
        density: {
          enable: true,
          area: isMobile ? 1200 : 800,
        },
        value: isMobile ? 20 : 35,
      },
      opacity: {
        value: { min: 0.1, max: 0.35 },
      },
      shape: {
        type: 'circle',
      },
      size: {
        value: { min: 0.5, max: 2 },
      },
    },
    detectRetina: true,
  }), [theme, isMobile]);

  if (init) {
    return (
      <div ref={wrapperRef} style={{ position: 'absolute', inset: 0 }}>
        <Particles
          id="services-particles"
          className="services-particles"
          particlesLoaded={particlesLoaded}
          options={particlesOptions}
        />
      </div>
    );
  }

  return <></>;
};

export default ServicesParticles;