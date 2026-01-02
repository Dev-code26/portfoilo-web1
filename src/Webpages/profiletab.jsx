import "./profiletab.css";
import React, { useState } from "react";
import { FaFacebook, FaTimes } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { Link } from "react-router-dom";

// --- NEW IMAGE IMPORTS ---
// Assuming these files are in the same directory or accessible via this path
import blog1 from '../assets/blog1.jpg'; 
import blog2 from '../assets//blog2.jpg';
import blog3 from '../assets/blog3.jpg'; 
import blog4 from '../assets/blog4.jpg'; 
// --- END NEW IMAGE IMPORTS ---


const OptionButton = ({ text, onMouseEnter, onMouseLeave, isActive, onClick }) => {
    return (
        <div 
            className="option-button-wrapper"
            onMouseEnter={onMouseEnter} 
            onMouseLeave={onMouseLeave} 
            onClick={onClick} // Handles the filter change
        >
            {/* Conditional class for active state: 'is-active' */}
            <div className={isActive ? "option-button is-active" : "option-button"}>
                {text}
            </div>
        </div>
    );
};

// --- NEW Modal Component (Lightbox) ---
const ImageModal = ({ imageUrl, onClose }) => {
    if (!imageUrl) return null; // Don't render if no image is selected

    return (
        <div className="image-modal-overlay" onClick={onClose}>
            {/* Prevents click on the image itself from closing the modal */}
            <div className="image-modal-content" onClick={e => e.stopPropagation()}>
                <img src={imageUrl} alt="Enlarged blog post image" />
                <button className="modal-close-button" onClick={onClose}>
                    <FaTimes />
                </button>
            </div>
        </div>
    );
};
// --- END Modal Component ---


function Webpage() {

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isCursorVisible, setIsCursorVisible] = useState(true);
  // NEW: State for portfolio filtering, defaults to 'Show All'
  const [activeFilter, setActiveFilter] = useState("Show All");
  
  // --- NEW MODAL STATE ---
  const [modalImage, setModalImage] = useState(null); // Stores the URL of the image to display

  // NEW: Image data array with URLs
  const blogImages = [
    { src: blog1, alt: 'Woman in jacket' },
    { src: blog2, alt: 'Butterfly' },
    { src: blog3, alt: 'Coffee mug' },
    { src: blog4, alt: 'Woman crouching' },
  ];
  // --- END NEW MODAL STATE ---
  
  const toggleMenu = () => {
    document.body.style.overflow = isMenuOpen ? "auto" : "hidden";
    setIsMenuOpen(!isMenuOpen);
  };
  const handleMouseMove = (e) => {
    // Only update position if the custom cursor is supposed to be visible
    if (isCursorVisible) {
      setCursorPos({ x: e.clientX, y: e.clientY });
    }
  };
  // Handlers to hide the custom cursor on interactive elements
  const hideCursor = () => setIsCursorVisible(false);
  const showCursor = () => setIsCursorVisible(true);
  // Handles the smooth scroll to the top of the page
  const handleBackToTop = () => {
    window.scrollTo({
      top: 0, 
      behavior: 'smooth' 
    });
  };
  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
  };
  
  // --- NEW MODAL HANDLERS ---
  const openModal = (imageUrl) => {
    setModalImage(imageUrl);
    document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
  };

  const closeModal = () => {
    setModalImage(null);
    document.body.style.overflow = 'auto'; // Re-enable scrolling
  };
  // --- END NEW MODAL HANDLERS ---


  const portfolioItems = [
  ];

  const filteredItems = portfolioItems.filter(item => 
    activeFilter === "Show All" || item.category === activeFilter
  );
  
  return (
    <div
      className="Webpage-Wrapper"
      onMouseMove={handleMouseMove} // Added mouse move listener for cursor tracking
    >
      
      {/* --- NEW: The Image Modal component must be placed here --- */}
      <ImageModal imageUrl={modalImage} onClose={closeModal} />
      {/* --------------------------------------------------------- */}

      <div className="Home-tab">
        {/* Header */}

        <div className="header-tab">
          {/* Apply handlers to the logo/branding for hiding */}
          <span onMouseEnter={hideCursor} onMouseLeave={showCursor}>
            DEV
          </span>
          {/* Centered Mobile Menu Toggle Container */}
          <div
            className="center-menu-toggle"
            onClick={toggleMenu}
            onMouseEnter={hideCursor}
            onMouseLeave={showCursor}
          >
            {/* Conditional rendering: FaTimes (X) when open, custom div (two bars) when closed */}
            {isMenuOpen ? (
              <FaTimes className="close-icon" />
            ) : (
              <div className="hamburger-icon">
                <div className="bar"></div>
                <div className="bar"></div>
              </div>
            )}
          </div>
          {/* Desktop Navigation - Hide cursor over links */}
          <div className="header-tab-2">
            <span onMouseEnter={hideCursor} onMouseLeave={showCursor}>
            <Link to="/" style={{textDecoration: "none", color: "black"}} >Home</Link>
            </span>
            <span onMouseEnter={hideCursor} onMouseLeave={showCursor}>
            <Link to="/portfolio" style={{textDecoration: "none", color: "black"}} >Portfolio</Link>
            </span>
            <span onMouseEnter={hideCursor} onMouseLeave={showCursor}>
            <Link to="/Blog" style={{textDecoration: "none", color: "black"}} >Blog</Link>
            </span>
            <span onMouseEnter={hideCursor} onMouseLeave={showCursor}>
            <Link to="/contact" style={{textDecoration: "none", color: "black"}} >Contact</Link>
            </span>
            <span onMouseEnter={hideCursor} onMouseLeave={showCursor}>
<Link to="/purchase" style={{textDecoration: "none", color: "black"}} ></Link> <a href="https://themeforest.net/item/naru-personal-portfolio-template/50476321?irgwc=1&afsrc=1&clickid=Q8wxtS3HVxycTssTa526BRjiUkpRRiVJ9xGu280&iradid=275988&irpid=3738095&iradtype=ONLINE_TRACKING_LINK&irmptype=mediapartner&mp_value1=&utm_campaign=af_impact_radius_3738095&utm_medium=affiliate&utm_source=impact_radius" target="_blank"rel="noopener noreferrer"style={{ textDecoration: "none", color: "black" }}>Purchase</a>
            </span>
          </div>

          {/* Social Logos - Hide cursor over icons */}
          <div className="logos">
            <FaFacebook onMouseEnter={hideCursor} onMouseLeave={showCursor} />
            <FaXTwitter onMouseEnter={hideCursor} onMouseLeave={showCursor} />
            <FaInstagram onMouseEnter={hideCursor} onMouseLeave={showCursor} />
          </div>

          {/* Mobile Menu Overlay */}
          {isMenuOpen && (
            <div className="mobile-nav-overlay">
              {/* Hide cursor over mobile links as well */}
              <span
                onClick={toggleMenu}
                onMouseEnter={hideCursor}
                onMouseLeave={showCursor}
              >
            <Link to="/" style={{textDecoration: "none", color: "black"}} >Home</Link>
              </span>
              <span
                onClick={toggleMenu}
                onMouseEnter={hideCursor}
                onMouseLeave={showCursor}
              >
            <Link to="/portfolio" style={{textDecoration: "none", color: "black"}} >Portfolio</Link>
              </span>
              <span
                onClick={toggleMenu}
                onMouseEnter={hideCursor}
                onMouseLeave={showCursor}
              >
            <Link to="/Blog" style={{textDecoration: "none", color: "black"}} >Blog</Link>
              </span>
              <span
                onClick={toggleMenu}
                onMouseEnter={hideCursor}
                onMouseLeave={showCursor}
              >
            <Link to="/contact" style={{textDecoration: "none", color: "black"}} >Contact</Link>
              </span>
              <span
                onClick={toggleMenu}
                onMouseEnter={hideCursor}
                onMouseLeave={showCursor}
              >
<Link to="/purchase" style={{textDecoration: "none", color: "black"}} ></Link> <a href="https://themeforest.net/item/naru-personal-portfolio-template/50476321?irgwc=1&afsrc=1&clickid=Q8wxtS3HVxycTssTa526BRjiUkpRRiVJ9xGu280&iradid=275988&irpid=3738095&iradtype=ONLINE_TRACKING_LINK&irmptype=mediapartner&mp_value1=&utm_campaign=af_impact_radius_3738095&utm_medium=affiliate&utm_source=impact_radius" target="_blank"rel="noopener noreferrer"style={{ textDecoration: "none", color: "black" }}>Purchase</a>
              </span>
            </div>
          )}
        </div>

        {/* Hero Section */}
        <div className="main-content-area">
          <div className="side-heading-1">
            <div className="blog-heading">
              <span> Blog Post Title  </span> <br/>
            </div>
          </div>
        </div>
        <div className="post-titles">
          <div className="post-info">
            <h3>Category:</h3>
            <p>Lifestyle</p>
          </div>
          <div className="post-info">
            <h3>Posted by:</h3>
            <p>admin</p>
          </div>
          <div className="post-info">
            <h3>Tags:</h3>
            <p>
              <span>#Food</span> <span>#Style</span> <span>#Tips</span>
            </p>
          </div>
          <div className="post-info">
            <h3>Posted on:</h3>
            <p>Jan 12</p>
          </div>
        </div>
        <div className="about-tab">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et
          dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex 
          ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
          fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt 
          mollit anim id est laborum.
          
        </div>
        
        {/* --- NEW: THE IMAGE GRID IMPLEMENTATION --- */}
        
        <div className="blog-img-grid-container">
          <div>
            <div className='blog-img-grid'>
                {blogImages.map((image, index) => (
                    <div 
                        key={index}
                        className='blog-img-item' 
                        style={{ 
                            backgroundImage: `url(${image.src})` 
                        }}
                        aria-label={image.alt}
                        // Add click handler to open the modal
                        onClick={() => openModal(image.src)}
                        onMouseEnter={hideCursor} // Hide custom cursor over clickable images
                        onMouseLeave={showCursor} // Show custom cursor when leaving
                    >
                    </div>
                 
                ))}
                </div>
            </div>
        </div>
        {/* --- END IMAGE GRID IMPLEMENTATION --- */}
        
        <div className="projects-tab">
          
        </div>
        <div className="address-bar">
          <div className="address-tab">
            © 2024 FlaTheme, All Rights Reserved.
          </div>
          {/* ATTACH onClick HANDLER HERE */}
          <div
            className="Back-top"
            onMouseEnter={hideCursor}
            onMouseLeave={showCursor}
            onClick={handleBackToTop} 
          >
            Back to top
          </div>
        </div>
      </div>
    </div> // Closing tag for Webpage-Wrapper
  );
}

export default Webpage;