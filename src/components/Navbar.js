import React, { useState } from "react";
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaRocket, FaSignOutAlt, FaBars, FaTimes } from 'react-icons/fa';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('eduNovaAuth');
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar-transparent">
      <div className="nav-container-new">
        <div className="nav-logo-mobile">
          <Link to="/" className="logo-dark" onClick={closeMenu}>
            <FaRocket style={{ fontSize: '1.8rem', marginRight: '0.5rem', color: 'var(--primary-blue)' }} />
            <span>EduNova</span>
          </Link>
        </div>

        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <ul className="nav-links-left">
            <li>
              <Link to="/about" className={isActive('/about')} onClick={closeMenu}>About</Link>
            </li>
            <li>
              <Link to="/courses" className={isActive('/courses')} onClick={closeMenu}>Courses</Link>
            </li>
          </ul>

          <div className="nav-logo-center desktop-only">
            <Link to="/" className="logo-dark" onClick={closeMenu}>
              <FaRocket style={{ fontSize: '1.8rem', marginRight: '0.5rem', color: 'var(--primary-blue)' }} />
              <span>EduNova</span>
            </Link>
          </div>

          <ul className="nav-links-right">
            <li>
              <Link to="/services" className={isActive('/services')} onClick={closeMenu}>Services</Link>
            </li>
            <li>
              <Link to="/contact" className={isActive('/contact')} onClick={closeMenu}>Contact</Link>
            </li>
            <li className="logout-li">
              <button onClick={() => { handleLogout(); closeMenu(); }} className="logout-btn" title="Logout">
                <FaSignOutAlt />
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
