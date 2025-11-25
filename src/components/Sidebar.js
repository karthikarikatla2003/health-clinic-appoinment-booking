import '../styles/Sidebar.css';
import { navLinks } from '../data/navLinks';

export default function Sidebar({ onNavigate = () => {}, active = '', isOpen = false, onClose = () => {} }) {
  // Hide Sign Up and Login options from the sidebar on main site pages
  const hideOnPages = ['Home', 'Services', 'Doctors', 'Book Appointment', 'History'];
  const visibleLinks = navLinks.filter((link) => {
    if (hideOnPages.includes(active) && (link === 'Sign Up' || link === 'Login')) return false;
    return true;
  });

  return (
    <>
      <div className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="Primary navigation">
        <h3>Navigation</h3>
        <ul>
          {visibleLinks.map((link, index) => (
            <li
              key={index}
              className={link === active ? 'active' : ''}
            >
              <button className="nav-btn" onClick={() => onNavigate(link)}>{link}</button>
            </li>
          ))}
        </ul>
      </div>
      {/* overlay for mobile when sidebar is open */}
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
    </>
  );
}
