import '../styles/Header.css';

import { Bell, Phone } from 'lucide-react';

export default function Header({ phone = '(555) 123-4567', user = null, onLogout = () => {}, onNavigate = () => {}, active = '', onToggleSidebar = () => {} }) {
  return (
    <header className="header" role="banner">
      <button className="hamburger" aria-label="Open navigation" onClick={onToggleSidebar}>
        <span></span>
        <span></span>
        <span></span>
      </button>
      <div className="logo">Healthcare Clinic</div>
      <input aria-label="Search" type="text" placeholder="Search services, doctors..." className="search-bar" />
      <div className="header-right">
        <button className="phone-cta" aria-label={`Call clinic ${phone}`} onClick={() => window.location.href = `tel:${phone.replace(/[^0-9+]/g, '')}`}>
          <Phone /> <span className="phone-text">{phone}</span>
        </button>
        <Bell className="icon" aria-hidden="true" />
        {user ? (
          <>
            <span className="username">{user.name}</span>
            <button className="add-btn" onClick={onLogout}>Logout</button>
          </>
        ) : (
          <>
            {
              // hide login button on pages where auth links should be hidden
              !['Home', 'Services', 'Doctors', 'Book Appointment'].includes(active) && (
                <button className="add-btn" onClick={() => onNavigate('Login')}>Login</button>
              )
            }
          </>
        )}
      </div>
    </header>
  );
}
