import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" onClick={closeMenu}>
          <h2>Luxe Salon</h2>
        </Link>
      </div>

      <button className={`menu-toggle ${isOpen ? "active" : ""}`} onClick={toggleMenu} aria-label="Toggle menu">
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </button>

      <div className={`nav-links ${isOpen ? "active" : ""}`}>
        <NavLink to="/" end className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} onClick={closeMenu}>
          Home
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} onClick={closeMenu}>
          About
        </NavLink>
        <NavLink to="/services" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} onClick={closeMenu}>
          Services
        </NavLink>
        <NavLink to="/booking" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} onClick={closeMenu}>
          Book Now
        </NavLink>
        <NavLink to="/contact" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} onClick={closeMenu}>
          Contact
        </NavLink>
        <NavLink to="/bookings" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} onClick={closeMenu}>
          My Bookings
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;