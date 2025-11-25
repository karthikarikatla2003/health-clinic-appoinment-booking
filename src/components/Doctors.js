import React, { useState } from 'react';
import '../styles/DashboardMainContent.css';

const doctors = [
  { name: 'Ms. srinitha', specialty: 'Cardiology', availability: 'Mon, Wed, Fri — 9:00-13:00', bio: 'Interventional cardiologist with 10+ years experience.' },
  { name: 'Dr. karthik', specialty: 'Dentistry', availability: 'Tue, Thu — 10:00-16:00', bio: 'Compassionate dentist focused on patient comfort.' },
  { name: 'Ms. Poojitha', specialty: 'Pediatrics', availability: 'Mon-Fri — 14:00-18:00', bio: 'Pediatrician focused on growth and development.' },
  { name: 'Ms. Manasa', specialty: 'Dermatology', availability: 'Wed, Fri — 11:00-16:00', bio: 'Dermatologist for medical and cosmetic needs.' },
];

export default function Doctors({ onBook = () => {} }) {
  const [filter, setFilter] = useState('All');
  const specialties = ['All', ...Array.from(new Set(doctors.map(d => d.specialty)))];

  const visible = filter === 'All' ? doctors : doctors.filter(d => d.specialty === filter);

  return (
    <main className="dashboard-main-content">
      <div className="page-header">
        <h2>Our Doctors</h2>
        <p className="lead">Search by specialty and book appointments with trusted clinicians.</p>
      </div>

      <div className="filter-row">
        <label className="filter-label">Filter:</label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          {specialties.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="doctors-list">
        {visible.map((d) => (
          <article key={d.name} className="doctor-card service-animated">
            <div className="doctor-info">
              <h3>{d.name}</h3>
              <p className="specialty">{d.specialty}</p>
              <p className="availability">{d.availability}</p>
              <p className="bio">{d.bio}</p>
            </div>
            <div className="doctor-actions">
              <button className="primary" onClick={() => onBook(d)}>Book</button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
