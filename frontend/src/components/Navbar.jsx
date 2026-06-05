import React from "react";
import { Link } from "react-router-dom";
import "../components/Navbar.css"; // Make sure the path matches your folder structure

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h2>
          <Link to="/">Kathir Grievance Portal</Link>
        </h2>
      </div>

      <div className="nav-links">
        <Link to="/" className="nav-item">Home</Link>
        <Link to="/login" className="nav-item login-btn">Login</Link>
        <Link to="/register" className="nav-item register-btn">Register</Link>
      </div>
    </nav>
  );
}

export default Navbar;