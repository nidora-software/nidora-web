/* HomeSection.tsx */
import React from "react";
import { useLanguage } from "../i18n/LanguageContext";

const HomeSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="section">
      <video className="home-video-bg" autoPlay muted loop playsInline>
        <source src={require("../assets/videos/bg.mp4")} type="video/mp4" />
      </video>
      <div className="home-overlay"></div>
      <div className="section-content">
        <h1>{t.home.heading}</h1>
        <p>{t.home.description}</p>
      </div>
    </section>
  );
};

export default HomeSection;
