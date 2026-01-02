import "./portfolio.css";
import React, { useState } from "react";
import { FaFacebook, FaTimes } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { LuMessageCircleMore } from "react-icons/lu";
import { BsBrush } from "react-icons/bs";
import { HiOutlineChartBar } from "react-icons/hi2";
import { CiStar } from "react-icons/ci";
import { VscPaintcan } from "react-icons/vsc";
import { BsPen } from "react-icons/bs"; 
import Portfolio1 from "../assets/portfolio1.jpg";
import Portfolio2 from "../assets/portfolio2.jpg";
import Portfolio3 from "../assets/portfolio3.jpg";
import Portfolio4 from "../assets/portfolio4.jpg";
import Portfolio5 from "../assets/portfolio5.jpg"; 
import Portfolio6 from "../assets/portfolio6.jpg"; 
import { Link } from "react-router-dom";

// OptionButton Component: Now includes isActive and onClick props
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

  // NEW: Function to handle button click and set the active filter
  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
  };

  // NEW: Define the Portfolio Images with their categories
  const portfolioItems = [
    { id: 1, src: Portfolio1, alt: "Abstract sphere", category: "First" },
    { id: 2, src: Portfolio2, alt: "Liquid metal hand", category: "Second" },
    { id: 3, src: Portfolio3, alt: "Pink fabric abstract", category: "Second" },
    { id: 4, src: Portfolio4, alt: "Abstract lines figure", category: "First" },
    { id: 5, src: Portfolio5, alt: "Vaporwave statue head", category: "First" },
    { id: 6, src: Portfolio6, alt: "Pixelated digital earth", category: "Second" },
  ];

  // NEW: Filter the items based on the active state
  const filteredItems = portfolioItems.filter(item => 
    activeFilter === "Show All" || item.category === activeFilter
  );
  
  const data = [
    {
      id: "01.",
      icon: <BsBrush />,
      title: "UI & UX Design",
      text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. It has been the industry's standard dummy text ever since the 1500s",
    },
    {
      id: "02.",
      icon: <HiOutlineChartBar />,
      title: "Social Marketing",
      text: "It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged",
    },
    {
      id: "03.",
      icon: <CiStar />,
      title: "Branding",
      text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. It has been the industry's standard dummy text ever since the 1500s",
    },
    {
      id: "04.",
      icon: <VscPaintcan />,
      title: "Graphic Design",
      text: "It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged",
    },
    {
      id: "05.",
      icon: <BsPen />,
      title: "Copywriting",
      text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. It has been the industry's standard dummy text ever since the 1500s",
    },
    {
      id: "06.",
      icon: <LuMessageCircleMore />,
      title: "Consulting",
      text: "It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged",
    },
  ];

  return (
    // Attach the mouse move listener to the outermost element (or a full-screen wrapper)
    // Also set the style 'cursor: none' on this wrapper (and in CSS) to hide the default cursor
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
             <Link to="/blog" style={{textDecoration: "none", color: "black"}}>Blog</Link>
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
             <Link to="/blog" style={{textDecoration: "none", color: "black"}}>Blog</Link>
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
            <div className="latest-tab">
              <span>  My Latest Works  </span> <br/>
            </div>
          </div>
          
            {/* FILTER BUTTON IMPLEMENTATION */}
          <div className="option-button-container">
            <OptionButton 
                text="Show All" 
                isActive={activeFilter === "Show All"} // Check if filter is active
                onClick={() => handleFilterClick("Show All")} // Set filter
                onMouseEnter={hideCursor} 
                onMouseLeave={showCursor}  
            />
            <OptionButton 
                text="First" 
                isActive={activeFilter === "First"} // Check if filter is active
                onClick={() => handleFilterClick("First")} // Set filter
                onMouseEnter={hideCursor} 
                onMouseLeave={showCursor}  
            />
            <OptionButton 
                text="Second" 
                isActive={activeFilter === "Second"} // Check if filter is active
                onClick={() => handleFilterClick("Second")} // Set filter
                onMouseEnter={hideCursor} 
                onMouseLeave={showCursor}  
            />
          </div>
            {/* END FILTER BUTTON IMPLEMENTATION */}
        </div>

        {/* Images Section - Dynamically filtered and rendered */}
        <div className="images-tab-1">
          {filteredItems.map(item => (
            <div 
              key={item.id} // Key is essential for lists in React
              className="ii"
              onMouseEnter={hideCursor} 
              onMouseLeave={showCursor} 
            >
              <img
                src={item.src}
                alt={item.alt}             
              />
            </div>
          ))}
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