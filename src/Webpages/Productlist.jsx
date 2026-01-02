import React, { useState } from 'react';
import './Productlist.css'; 

// NOTE: You must have these logo files in your assets folder 
// (or adjust the paths below). Assuming you have them as SVGs or PNGs.
import LogoInitial from '../assets/logo-soundwave.svg'; // Placeholder for the initial logo
import LogoHover from '../assets/logo-circlewave.svg';  // Placeholder for the hover logo

function Productlist() {
  const [isHovering, setIsHovering] = useState(false);

  // Determine current assets based on hover state
  const currentLogoSrc = isHovering ? LogoHover : LogoInitial;
  const textColorClass = isHovering ? 'text-hover' : 'text-initial';
  const logoText = "logoipsum";

  return (
    <div className="product-list-container">
      <div 
        className="logo-swap-area"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <img 
          src={currentLogoSrc} 
          alt="Animated Logo" 
          className="logo-icon-swap" 
        />
        
        <span className={`logo-text-swap ${textColorClass}`}>
          {logoText}
        </span>
      </div>
    </div>
  );
}

export default Productlist;