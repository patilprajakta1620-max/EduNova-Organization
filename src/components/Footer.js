import React from 'react';
import { Link } from 'react-router-dom';
import { FaRocket, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaFacebook, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';

function Footer() {
  return (
    <footer>
      <div className="footer-container">
        <div>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FaRocket style={{ fontSize: '1.8rem' }} />
            EduNova
          </h3>
          <p>
            EduNova Training Foundation is dedicated to empowering learners with practical skills and industry-aligned knowledge for accelerating their careers.
          </p>
        </div>
        <div>
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/courses">Courses</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3>Contact Info</h3>
          <ul style={{ listStyle: 'none', padding: 0, color: 'white' }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaEnvelope /> info@edunova.com</li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaPhoneAlt /> +91 8636547896</li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaMapMarkerAlt /> 123 Learning Street, Education City, Noida, Uttar Pradesh 201301</li>
          </ul>
        </div>
        <div>
          <h3>Follow Us</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li><a href="#facebook" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaFacebook /> Facebook</a></li>
            <li><a href="#linkedin" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaLinkedin /> LinkedIn</a></li>
            <li><a href="#twitter" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaTwitter /> Twitter</a></li>
            <li><a href="#instagram" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaInstagram /> Instagram</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 EduNova Training Foundation. All rights reserved. | Privacy Policy | Terms of Service</p>
      </div>
    </footer>
  );
}

export default Footer;
