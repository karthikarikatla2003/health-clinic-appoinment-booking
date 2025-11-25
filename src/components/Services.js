import React, { useState } from 'react';
import '../styles/DashboardMainContent.css';
import ServiceModal from './ServiceModal';

const services = [
  {
    name: 'General Checkup',
    details: 'Comprehensive physical exam and routine lab tests.',
    prep: 'Arrive fasting for 8 hours for blood tests. Bring ID and insurance card.'
  },
  {
    name: 'Dental Care',
    details: 'Preventative and restorative dental services.',
    prep: 'Brush before visit. Avoid heavy foods right before appointment.'
  },
  {
    name: 'Cardiology',
    details: 'Heart health evaluation, ECG, stress tests.',
    prep: 'Bring list of current medications. Wear comfortable clothes.'
  },
];

export default function Services() {
  const [active, setActive] = useState(null);
  return (
    <main className="dashboard-main-content">
      <div className="page-header">
        <h2>Services</h2>
        <p className="lead">Detailed service descriptions and preparation notes to help you prepare.</p>
      </div>

      <div className="services-list">
        {services.map((s) => (
          <section key={s.name} className="service-card service-animated">
            <div className="service-top">
              <h3>{s.name}</h3>
              <div className="service-actions">
                <button className="secondary" onClick={() => setActive(s)}>Learn more</button>
              </div>
            </div>
            <p className="service-details">{s.details}</p>
            <p className="prep-notes"><strong>Prep:</strong> {s.prep}</p>
          </section>
        ))}
      </div>

      {active && <ServiceModal service={active} onClose={() => setActive(null)} />}
    </main>
  );
}
