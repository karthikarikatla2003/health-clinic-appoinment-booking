import React from 'react';
import '../styles/DashboardMainContent.css';

export default function ServiceModal({ service = null, onClose = () => {} }) {
  if (!service) return null;

  return (
    <div className="svc-modal-overlay" role="dialog" aria-modal="true">
      <div className="svc-modal">
        <header className="svc-modal-header">
          <h3>{service.name}</h3>
          <button className="svc-close" onClick={onClose} aria-label="Close">✕</button>
        </header>

        <div className="svc-body">
          <p className="service-details">{service.details}</p>
          <p className="prep-notes"><strong>Preparation:</strong> {service.prep}</p>
          {service.extra && <p className="extra">{service.extra}</p>}
        </div>

        <footer className="svc-footer">
          <button className="secondary" onClick={onClose}>Close</button>
        </footer>
      </div>
    </div>
  );
}
