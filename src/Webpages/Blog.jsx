import "./blog.css";
import React, { useState } from "react";
import { FaFacebook, FaTimes } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";

import { Link } from "react-router-dom";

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


function Webpage() {

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isCursorVisible, setIsCursorVisible] = useState(true);

  // NEW: State for portfolio filtering, defaults to 'Show All'
  const [activeFilter, setActiveFilter] = useState("Show All");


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
      {/* 3. The Custom Cursor/Image */}
   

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
              <span> Latest Blog Posts  </span> <br/>
            </div>
          </div>
          
          
        </div>
     <div className="blog-section">
  <div className="blog-post-1">
    <p className="blog-meta">Jan 12 – <span>Health</span></p>
    <h2 className="blog-title" style={{fontFamily:' zora-sans-serif'}}>Self care & being free</h2>
    <p className="blog-description">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
      tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim <br/>
      veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
      commodo consequat.
    </p>
    <Link to="/profiletab" style={{textDecoration: "none", color: "black"}} ><button className="read-more">Read More</button></Link>
  </div>

  <div className="blog-post-2">
    <p className="blog-meta">Jan 12 – <span>Foods</span></p>
    <h2 className="blog-title">My Favourite Drinks</h2>
    <p className="blog-description">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
      tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim <br/>
      veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
      commodo consequat.
    </p>
    <Link to="/profiletab" style={{textDecoration: "none", color: "black"}} ><button className="read-more">Read More</button></Link>
  </div>

  
  <div className="blog-post-3">
    <p className="blog-meta">Jan 12 – <span>Tips & Tricks</span></p>
    <h2 className="blog-title">Taking Good Portraits</h2>
    <p className="blog-description">
      Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat..
    </p>
    <Link to="/profiletab" style={{textDecoration: "none", color: "black"}} ><button className="read-more">Read More</button></Link>
    
  </div>
  
  <div className="blog-post-4">
    <p className="blog-meta">Jan 12 – <span>Lifestyle</span></p>
    <h2 className="blog-title">Morning Routine</h2>
    <p className="blog-description">
    Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat..     </p>
    <Link to="/profiletab" style={{textDecoration: "none", color: "black"}} ><button className="read-more">Read More</button></Link>
  </div>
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