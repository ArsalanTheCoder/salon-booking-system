import { Link } from "react-router-dom";
import { OPENING_HOURS, SOCIAL_LINKS } from "../utils/constants";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        
        {/* Brand Section */}
        <div className="footer-section brand-section">
          <h2 className="footer-logo">Luxe Salon</h2>
          <p className="footer-tagline">
            Experience premium beauty treatments and stylist services designed to elevate your natural glow.
          </p>
          <div className="social-icons">
            <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              Facebook
            </a>
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              Instagram
            </a>
            <a href={SOCIAL_LINKS.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              Twitter
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section links-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/booking">Book Now</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/bookings">My Bookings</Link></li>
          </ul>
        </div>

        {/* Opening Hours */}
        <div className="footer-section hours-section">
          <h3>Opening Hours</h3>
          <ul className="hours-list">
            {Object.entries(OPENING_HOURS).map(([days, hours]) => (
              <li key={days}>
                <span className="days">{days}</span>
                <span className="time">{hours}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section contact-section">
          <h3>Get In Touch</h3>
          <ul className="contact-list">
            <li>
              <span className="icon">📍</span>
              <span className="text">123 Beauty Ave, Ste 400, New York, NY</span>
            </li>
            <li>
              <span className="icon">📞</span>
              <span className="text">+1 (555) 019-2834</span>
            </li>
            <li>
              <span className="icon">✉️</span>
              <span className="text">appointments@luxesalon.com</span>
            </li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Luxe Salon & Spa. All Rights Reserved. Designed for premium elegance.</p>
      </div>
    </footer>
  );
}

export default Footer;
