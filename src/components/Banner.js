/* Navbar.js */
import React from 'react';
import BannerBG from '../assets/images/banner.webp';

function Banner() {
  return (
    <nav className="banner">
      <div className="banner-content">
        <img src={BannerBG} alt="banner" />
      </div>
      <div className='overlay' />
    </nav>
  );
}

export default Banner;