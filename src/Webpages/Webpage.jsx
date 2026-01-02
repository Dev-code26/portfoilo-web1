import "./Webpage.css";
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
import TalkButton from "./TalkButton";
// import ViewButton from "./ViewButton";
import cursorimg from "../assets/cursorimg.png"; // Imported correctly
import { Link } from "react-router-dom";

function Webpage() {

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isCursorVisible, setIsCursorVisible] = useState(true);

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

  // Handlers to hide the custom cursor on interactive elements (NEW)
  const hideCursor = () => setIsCursorVisible(false);
  const showCursor = () => setIsCursorVisible(true);

  // NEW FUNCTION: Handles the smooth scroll to the top of the page
  const handleBackToTop = () => {
    window.scrollTo({
      top: 0, 
      behavior: 'smooth' // This creates the smooth scrolling effect
    });
  };
  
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
      onMouseMove={handleMouseMove}
      onMouseEnter={showCursor}
      onMouseLeave={showCursor}
    >
      {/* 3. The Custom Cursor/Image (FIXED IMPORT) */}
      {isCursorVisible && (
        <div
          className="custom-cursor-image"
          style={{
            position: "fixed",
            left: cursorPos.x,
            top: cursorPos.y,
            // Use 'transform' for smooth animation, adjust -50% to center your image
            transform: "translate(-50%, -50%)",
            // CRITICAL: Allows mouse events to pass through to elements underneath
            pointerEvents: "none",
            zIndex: 9999,
          }}
        >
          {/* Replace this div with your actual image tag or custom SVG/Icon */}
          <div
            style={{
              width: "50px",
              height: "50px",
              borderRadius: "50%",
              backgroundColor: "rgba(255, 255, 255, 0.5)",
              transition: "transform 0.1s linear",
            }}
          >
            {/* FIX APPLIED HERE: Used {cursorimg} instead of " cursorimg" */}
            {<img src={cursorimg} alt="Custom Cursor" style={{ width: '100%', height: '100%' }}/>}
          </div>
        </div>
      )}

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
          <div className="side-heading">
             Hi! I'm Dev Dharsan.          
          </div>
          {/* Hide cursor over the TalkButton component */}
          <div
            className="talk-button-area"
            onMouseEnter={hideCursor}
            onMouseLeave={showCursor}
          >
            <div style={{ paddingLeft: "6vh" }}>
             <Link to="/contact" style={{textDecoration: "none", color: "black"}} ><TalkButton /></Link> 
            </div>
          </div>
        </div>

        {/* Images Section - Hide cursor over all images */}
        <div className="images-tab">
          <div className="ii">
            <img
              src={Portfolio1}
              alt="Abstract sphere"
              onMouseEnter={hideCursor}
              onMouseLeave={showCursor}
            />
          </div>
          <div className="ii">
            <img
              src={Portfolio2}
              alt="Liquid metal hand"
              onMouseEnter={hideCursor}
              onMouseLeave={showCursor}
            />
          </div>
          <div className="ii">
            <img
              src={Portfolio3}
              alt="Pink fabric abstract"
              onMouseEnter={hideCursor}
              onMouseLeave={showCursor}
            />
          </div>
          <div className="ii">
            <img
              src={Portfolio4}
              alt="Abstract lines figure"
              onMouseEnter={hideCursor}
              onMouseLeave={showCursor}
            />
          </div>
        </div>

        {/* View Button - Hide cursor over the ViewButton component */}
        <div
          className="view-button"
          onMouseEnter={hideCursor}
          onMouseLeave={showCursor}
        >
{/*           <ViewButton /> */}
        </div>

        {/* Table View Section - Hide cursor over the service cards */}
        <div className="table-view">
          {data.map((item) => (
            <div
              key={item.id}
              className="table-card"
              onMouseEnter={hideCursor}
              onMouseLeave={showCursor}
            >
              <span className="table-number">{item.id}</span>
              <div className="table-content">
                <div className="table-icon">{item.icon}</div>
                <div className="table-text-content">
                  <h3 className="table-title">{item.title}</h3>
                  <p className="table-text">{item.text}</p>
                </div>
            </div>
            </div>
          ))}
        </div>

        <div className="split-tab">
          <div className="split-bar">
            <span> Education  </span>
            <div className="ex-tab">
              <span>Experience</span>
            </div>
          </div>
          <div className="experience-tab">
            <div
              className="experience-box"
              style={{
                borderRight: "1px solid black",
                borderBottom: "1px solid black",
              }}
            >
              <p className="year">2019 – 2020</p>
              <h3 className="title">Master in Computer Science</h3>
              <p className="desc">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>

            <div
              className="experience-box"
              style={{
                borderLeft: "1px solid black",
                borderBottom: "1px solid black",
              }}
            >
              <p className="year">2021 – 2024</p>
              <h3 className="title">Chief Operating Officer @flatheme</h3>
              <p className="desc">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>

            <div className="experience-box-1">
              <p className="year">2015 – 2019</p>
              <h3 className="title">Bachelor in Computer Science</h3>
              <p className="desc">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>

            <div className="mobile-view">
              <span>Experience</span>
            </div>
            <div className="experience-box-2">
              <p className="year">2019 – 2021</p>
              <h3 className="title">UI & UX Designer @flatheme</h3>
              <p className="desc">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>

            <div
              className="experience-box"
              style={{
                borderRight: "1px solid black",
                borderBottom: "1px solid black",
              }}
            >
              <p className="year">2019 – 2020</p>
              <h3 className="title">Certificate in UI & UX Design</h3>
              <p className="desc">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>

            <div
              className="experience-box"
              style={{
                borderLeft: "1px solid black",
                borderBottom: "1px solid black",
              }}
            >
              <p className="year">2018 – 2019</p>
              <h3 className="title">Creative Director @flatheme</h3>
              <p className="desc">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>
          </div>
        </div>
        <div className="mail-tab">
          <div className="mail-id">devdharsan528@gmail.com</div>
        </div>
        <div className="address-bar">
          <div className="address-tab">
            © All Rights Reserved.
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