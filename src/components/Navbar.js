import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaRocket, FaSignOutAlt } from 'react-icons/fa';

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('eduNovaAuth');
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar-transparent">
      <div className="nav-container-new">
        <ul className="nav-links-left">
          <li>
            <Link to="/" className={isActive('/')}>Home</Link>
          </li>
          <li>
            <Link to="/about" className={isActive('/about')}>About</Link>
          </li>
          <li>
            <Link to="/courses" className={isActive('/courses')}>Courses</Link>
          </li>
        </ul>

        <div className="nav-logo-center">
          <Link to="/" className="logo-dark">
            <FaRocket style={{ fontSize: '1.8rem', marginRight: '0.5rem', color: 'var(--primary-blue)' }} />
            <span>EduNova</span>
          </Link>
        </div>

        <ul className="nav-links-right">
          <li>
            <Link to="/services" className={isActive('/services')}>Services</Link>
          </li>
          <li>
            <Link to="/contact" className={isActive('/contact')}>Contact</Link>
          </li>
          <li>
            <button onClick={handleLogout} className="logout-btn" title="Logout">
              <FaSignOutAlt />
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
