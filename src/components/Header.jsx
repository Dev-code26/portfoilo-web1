import React, { useState } from 'react'
import { FaFacebook, FaInstagram } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { Link } from "react-router-dom";
import "../Webpages/Webpage.css";

const Header = () => {

     const [isCursorVisible, setIsCursorVisible] = useState(true);
     const [isMenuOpen, setIsMenuOpen] = useState(false);

    const hideCursor = () => setIsCursorVisible(false);
  const showCursor = () => setIsCursorVisible(true);

  const toggleMenu = () => {
    document.body.style.overflow = isMenuOpen ? "auto" : "hidden";
    setIsMenuOpen(!isMenuOpen);
  };

  return (
        <div className="header-tab" style={{backgroundColor: ""}}>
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
            <span onMouseEnter={hideCursor} onMouseLeave={showCursor}  >
            <Link to="/portfolio" style={{textDecoration: "none", color: "black"}} >Portfolio</Link>
            </span>
            <span onMouseEnter={hideCursor} onMouseLeave={showCursor}>
            <Link to="/Blog" style={{textDecoration: "none", color: "black"}} > Blog</Link>
            </span>
            <span onMouseEnter={hideCursor} onMouseLeave={showCursor}>
            <Link to="/Contact" style={{textDecoration: "none", color: "black"}} > Contact</Link>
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
             <Link to="/Blog" style={{textDecoration: "none", color: "black"}} > Blog</Link>
              </span>
              <span
                onClick={toggleMenu}
                onMouseEnter={hideCursor}
                onMouseLeave={showCursor}
              >
             <Link to="/Contact" style={{textDecoration: "none", color: "black"}} > Contact</Link>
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
  )
}

export default Header
