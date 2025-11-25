import React from 'react';
import '../styles/Footer.css';
import { navLinks } from '../data/navLinks';

export default function Footer() {
  const quickLinks = navLinks.filter(l => l !== 'Sign Up' && l !== 'Login');
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="footer-inner">
        <div className="footer-col about">
          <h4>Healthcare Clinic</h4>
          <p>Compassionate care, trusted specialists and easy online booking. Visit our clinic or call to speak with a care coordinator.</p>
          <address>
            <p>Phase 1, KPHP<br />Hyderabad, Telangana<br />Phone: <a href="tel:+911234567890">(+91) 123-456-7890</a><br />Email: <a href="mailto:info@clinic.example.com">info@clinic.example.com</a></p>
          </address>
        </div>

        <div className="footer-col links">
          <h5>Quick Links</h5>
          <ul>
            {quickLinks.map((L) => (
              <li key={L}><a href="#" onClick={(e) => { e.preventDefault(); const navEvent = new CustomEvent('site:navigate', { detail: { page: L } }); window.dispatchEvent(navEvent); }}>{L}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer-col newsletter">
          <h5>Stay Informed</h5>
          <p>Get clinic updates and health tips.</p>
          <form className="footer-newsletter" onSubmit={(e) => { e.preventDefault(); const em = e.target.email.value; alert(`Subscribed: ${em}`); e.target.reset(); }}>
            <input name="email" type="email" placeholder="Your email" required />
            <button type="submit" className="primary">Subscribe</button>
          </form>
          <div className="socials">
            <a href="#" aria-label="Twitter">Twitter</a>
            <a href="#" aria-label="Facebook">Facebook</a>
            <a href="#" aria-label="LinkedIn">LinkedIn</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <small>© {new Date().getFullYear()} Healthcare Clinic — clinic.com All rights reserved.</small>
      </div>
    </footer>
  );
}
