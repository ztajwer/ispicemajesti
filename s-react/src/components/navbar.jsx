import React from "react";
import { Link } from "react-router-dom";
import "./nav.css";
import logo from "/assests/logo.png";

function Nav() {
  const toggleMenu = () => {
    document.querySelector(".links").classList.toggle("active");
  };

  return (
    <nav>
      <img src={logo} className="logo" alt="logo" />

      {/* Hamburger Menu */}
      <div className="hamburger" onClick={toggleMenu}>
        ☰
      </div>

      {/* Navbar Links */}
      <div className="links">
        <Link to="/" className="anchor">Home</Link>
        <Link to="/about" className="anchor">About</Link>
        <Link to="/menu" className="anchor">Menu</Link>
        <Link to="/gallery" className="anchor">Gallery</Link>
        <Link to="/contact" className="anchor">Contact</Link>
        <Link to="/eventat" className="anchor">Events</Link>
        <Link to="/reservation" className="anchor">Reservation</Link>
      </div>
    </nav>
  );
}

export default Nav;
