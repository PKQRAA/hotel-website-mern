import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3>Grand Luxury Hotel</h3>
            <p>Experience luxury like never before. Book your perfect stay with us and create unforgettable memories.</p>
            <p style={{ marginTop: '16px' }}>📍 123 Luxury Avenue, Paradise City</p>
            <p>📞 +1 (555) 123-4567</p>
            <p>✉️ info@grandluxuryhotel.com</p>
          </div>
          <div>
            <h3>Quick Links</h3>
            <p><Link to="/">Home</Link></p>
            <p><Link to="/rooms">Rooms</Link></p>
            <p><Link to="/gallery">Gallery</Link></p>
            <p><Link to="/contact">Contact</Link></p>
          </div>
          <div>
            <h3>Services</h3>
            <p>Spa & Wellness</p>
            <p>Fine Dining</p>
            <p>Room Service</p>
            <p>Airport Transfer</p>
          </div>
          <div>
            <h3>Follow Us</h3>
            <p>Facebook</p>
            <p>Instagram</p>
            <p>Twitter</p>
            <p>LinkedIn</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Grand Luxury Hotel. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
