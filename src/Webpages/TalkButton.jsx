import React, { useState } from 'react';
import './TalkButton.css'; // New dedicated CSS file for the button

const TalkButton = () => {
  // State to track if the mouse is over the button
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className='mobile-tab'>
    <div className={`talk-button-pill ${isHovered ? 'hover-style' : ''}`}
         onMouseEnter={() => setIsHovered(false)}
         onMouseLeave={() => setIsHovered(true)}
    >
      Let's Talk
      {/* Hand icon only visible in the default (black) state */}
      {/* {!isHovered && <span className="hand-cursor-icon"></span>}  */}
    </div>
    </div>

  );
};

export default TalkButton;