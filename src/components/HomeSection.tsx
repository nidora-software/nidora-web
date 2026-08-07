/* HomeSection.tsx */
import React, { useRef, useEffect } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import TechCarousel from "./TechCarousel";

const HomeSection: React.FC = () => {
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="home" className="section">
      <video ref={videoRef} className="home-video-bg" autoPlay muted loop playsInline>
        <source src="/videos/bg.mp4" type="video/mp4" />
      </video>
      <div className="home-overlay"></div>
      <div className="section-content">
        <h1>{t.home.heading}</h1>
        <p>{t.home.description}</p>
      </div>
      <TechCarousel />
    </section>
  );
};

export default HomeSection;
