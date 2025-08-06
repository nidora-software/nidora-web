/* HomeSection.tsx */
import React from "react";

const HomeSection: React.FC = () => {
  return (
    <section id="home" className="section">
      <video className="home-video-bg" autoPlay muted loop playsInline>
        <source src={require("../assets/videos/bg.mp4")} type="video/mp4" />
      </video>
      <div className="home-overlay"></div>
      <div className="section-content">
        <h1>Design, Develop, Deliver</h1>
        <p>
          We provide cutting-edge software solutions tailored to your business
          needs. Transform your ideas into reality with our expert development
          team.
        </p>
      </div>
    </section>
  );
};

export default HomeSection;
