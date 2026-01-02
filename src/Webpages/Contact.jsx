import "./Contact.css";
import React, { useState } from "react";
import { FaFacebook, FaTimes } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { Link } from "react-router-dom";
const OptionButton = ({
  text,
  onMouseEnter,
  onMouseLeave,
  isActive,
  onClick,
}) => {
  return (
    <div
      className="option-button-wrapper"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick} // Handles the filter change
    >
                 {" "}
      <div className={isActive ? "option-button is-active" : "option-button"}>
                        {text}           {" "}
      </div>
             {" "}
    </div>
  );
};

const ContactFormComponent = ({ hideCursor, showCursor }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.subject ||
      !formData.message
    ) {
      console.error("Manual Validation Error: Please fill all fields.");
      return;
    }

    console.log("Form Submitted:", formData);
  };

  return (
    <form onSubmit={handleSubmit} className="contact-form" autoComplete="off">
                 {" "}
      <div className="input-row">
                       {" "}
        <div className="input-group half-width">
                             {" "}
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className="text-input"
            autoComplete="off" // ADDED: Stop browser auto-suggestions
            onMouseEnter={hideCursor}
            onMouseLeave={showCursor}
          />
                         {" "}
        </div>
                       {" "}
        <div className="input-group half-width">
                             {" "}
          <input
            type="email"
            id="email"
            name="email"
            placeholder="E-Mail"
            value={formData.email}
            onChange={handleChange}
            className="text-input"
            autoComplete="off" // ADDED: Stop browser auto-suggestions
            onMouseEnter={hideCursor}
            onMouseLeave={showCursor}
          />
                         {" "}
        </div>
                   {" "}
      </div>
                 {" "}
      <div className="input-group full-width">
                       {" "}
        <input
          type="text"
          id="subject"
          name="subject"
          placeholder="Subject"
          value={formData.subject}
          onChange={handleChange}
          className="text-input"
          autoComplete="off" // ADDED: Stop browser auto-suggestions
          onMouseEnter={hideCursor}
          onMouseLeave={showCursor}
        />
                   {" "}
      </div>
                 {" "}
      <div className="input-group full-width">
                       {" "}
        <textarea
          id="message"
          name="message"
          placeholder="Message"
          value={formData.message}
          onChange={handleChange}
          className="textarea-input"
          autoComplete="off" // ADDED: Stop browser auto-suggestions
          onMouseEnter={hideCursor}
          onMouseLeave={showCursor}
        ></textarea>
                   {" "}
      </div>
                 {" "}
      <button
        type="submit"
        className="submit-button"
        onMouseEnter={hideCursor}
        onMouseLeave={showCursor}
      > <div className='message-box'>
        Send Message
        </div>            
        {" "}
      </button>
        {" "}
    </form>
  );
};

function Webpage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isCursorVisible, setIsCursorVisible] = useState(true); // NEW: State for portfolio filtering, defaults to 'Show All'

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
  }; // Handlers to hide the custom cursor on interactive elements (DEFINED HERE)

  const hideCursor = () => setIsCursorVisible(false);
  const showCursor = () => setIsCursorVisible(true); // Handles the smooth scroll to the top of the page

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
  };

  const portfolioItems = [];

  const filteredItems = portfolioItems.filter(
    (item) => activeFilter === "Show All" || item.category === activeFilter
  );
  return (
    <div
      className="Webpage-Wrapper"
      onMouseMove={handleMouseMove} // Added mouse move listener for cursor tracking
    >
            {/* 3. The Custom Cursor/Image */}     {" "}
      <div className="Home-tab">
               {" "}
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
               {" "}
        <div className="main-content-area">
                   {" "}
          <div className="side-heading-1">
                       {" "}
            <div className="blog-heading">
                            <span> Get In Touch </span> <br />           {" "}
            </div>
                     {" "}
          </div>
                 {" "}
        </div>
        <div className="logs-tab">
                     {" "}
          <div className="contact-item">
                           {" "}
            <div className="contact-header">
                                  <FaPhoneAlt className="contact-icon" />       
                          <span className="contact-title">Phone</span>         
                   {" "}
            </div>
                            <p className="contact-detail">+976 1234 4444</p>   
                   {" "}
          </div>
                     {" "}
          <div className="contact-item">
                           {" "}
            <div className="contact-header">
                                  <FaEnvelope className="contact-icon" />       
                          <span className="contact-title">Email</span>         
                   {" "}
            </div>
                           {" "}
            <p className="contact-detail">devdharsan528@gmail.com</p>           {" "}
          </div>
                     {" "}
          <div className="contact-item">
                           {" "}
            <div className="contact-header">
                                  <FaWhatsapp className="contact-icon" />       
                          <span className="contact-title">Whatsapp</span>       
                     {" "}
            </div>
                            <p className="contact-detail">+976 1234 4444</p>   
                   {" "}
          </div>
                     {" "}
          <div className="contact-item">
                           {" "}
            <div className="contact-header">
                                  <FaMapMarkerAlt className="contact-icon" />   
                              <span className="contact-title">Address</span>   
                         {" "}
            </div>
                           {" "}
            <p className="contact-detail">121 King St, Melbourne VIC 3000</p>   
                   {" "}
          </div>
                 {" "}
        </div>
                  
        <div className="information-box">
                 
          <div className="Navigation-tab">
                   {" "}
            <div className="map-box">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3903.5085682178283!2d79.80571647482336!3d11.939249688289262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a53619820bd88c5%3A0x7a70aefbe506c090!2sIINVSYS%20Pvt.%20Ltd!5e0!3m2!1sen!2sin!4v1762492494127!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{border:0}}
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
                   {" "}
            <span className="details-box">
                           {" "}
              <ContactFormComponent
                hideCursor={hideCursor}
                showCursor={showCursor}
              />
                     {" "}
            </span>
                   
          </div>
                 
        </div>
               {" "}
        <div className="address-bar">
                   {" "}
          <div className="address-tab">
                        © 2024 FlaTheme, All Rights Reserved.          {" "}
          </div>
                   {" "}
          <div
            className="Back-top"
            onMouseEnter={hideCursor}
            onMouseLeave={showCursor}
            onClick={handleBackToTop}
          >
                        Back to top          {" "}
          </div>
                 {" "}
        </div>
             {" "}
      </div>
         {" "}
    </div> // Closing tag for Webpage-Wrapper
  );
}

export default Webpage;
