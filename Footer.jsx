import React from 'react';
import { Mail, Phone } from 'lucide-react';
import '../styles/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3 className="footer-name" onClick={scrollToTop}>ATUL SHUKLA</h3>
            <p className="footer-tagline">
              Creative Scriptwriter, Producer & Content Strategist
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <h4 className="footer-heading">Quick Links</h4>
              <a href="#about" className="footer-link">About</a>
              <a href="#experience" className="footer-link">Experience</a>
              <a href="#work" className="footer-link">Work</a>
              <a href="#contact" className="footer-link">Contact</a>
            </div>

            <div className="footer-column">
              <h4 className="footer-heading">Contact</h4>
              <a href="mailto:shuklaatul077@gmail.com" className="footer-link">
                <Mail size={16} />
                shuklaatul077@gmail.com
              </a>
              <a href="tel:+918076492844" className="footer-link">
                <Phone size={16} />
                +91 8076492844
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} Atul Shukla. All rights reserved.
          </p>
          <p className="footer-credit">
            Crafted with passion for storytelling
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;