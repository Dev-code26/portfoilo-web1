import React, { useState } from 'react';
import './ViewButton.css'; // New dedicated CSS file for the button

const ViewButton = () => {
  // State to track if the mouse is over the button
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className='view-measure'>
    <div
      // Dynamically add 'hover-style' class based on state
      className={`view-button-pill ${isHovered ? 'hover-style' : ''}`}
      onMouseEnter={() => setIsHovered(false)}
      onMouseLeave={() => setIsHovered(true)}
    >
      View All Works
      {/* Hand icon only visible in the default (black) state */}
      {/* {!isHovered && <span className="hand-cursor-icon"></span>}  */}
    </div>
    </div>
  );
};

export default ViewButton;