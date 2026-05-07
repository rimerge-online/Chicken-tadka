import { GiChickenLeg } from 'react-icons/gi';
import { FiPhone, FiMapPin, FiClock } from 'react-icons/fi';
import { FaWhatsapp, FaInstagram, FaHeart, FaEnvelope } from 'react-icons/fa';
import './Footer.css';

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Menu', href: '#menu' },
  { name: 'Specials', href: '#specials' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
];

export default function Footer() {
  const handleClick = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      {/* Top Decorative Border */}
      <div className="footer-top-border" />

      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <img src="/images/logo.png" alt="Chicken Tadka Logo" className="footer-logo-img" />
            </div>
            <p className="footer-brand-desc">
              Where every dish tells a story of tradition, passion, and the perfect blend of Indian spices.
              Taste the authentic flavors that keep our customers coming back.
            </p>
            <div className="footer-social-links">
              <a href="https://wa.me/919826961784" target="_blank" rel="noopener noreferrer" className="footer-social" aria-label="WhatsApp"><FaWhatsapp /></a>
              <a href="#" className="footer-social" aria-label="Instagram"><FaInstagram /></a>
              <a href="mailto:chickentadka2016@gmail.com" className="footer-social" aria-label="Email"><FaEnvelope /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} onClick={(e) => handleClick(e, link.href)}>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Timing */}
          <div className="footer-column">
            <h4 className="footer-heading">Opening Hours</h4>
            <div className="footer-hours">
              <div className="hour-row">
                <span>Monday - Friday</span>
                <span className="hour-time">11:00 AM - 11:00 PM</span>
              </div>
              <div className="hour-row">
                <span>Saturday</span>
                <span className="hour-time">11:00 AM - 11:30 PM</span>
              </div>
              <div className="hour-row">
                <span>Sunday</span>
                <span className="hour-time">12:00 PM - 11:00 PM</span>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="footer-column">
            <h4 className="footer-heading">Contact Info</h4>
            <div className="footer-contact-list">
              <div className="footer-contact-item">
                <FiPhone className="footer-contact-icon" />
                <div>
                  <p>+91 9826961784</p>
                  <p>+91 8310804848</p>
                </div>
              </div>
              <div className="footer-contact-item">
                <FiMapPin className="footer-contact-icon" />
                <p>Shop No. 8, 9, 10, P.N.T. Road,<br />Nehru Nagar Chouraha, Bhopal</p>
              </div>
              <div className="footer-contact-item">
                <FiClock className="footer-contact-icon" />
                <p>Open All Days<br />11 AM - 11 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            © {new Date().getFullYear()} Chicken Tadka. All rights reserved.
          </p>
          <p className="footer-credit">
            Made with <FaHeart className="footer-heart" /> for great food lovers
          </p>
        </div>
      </div>
    </footer>
  );
}
