import React, { useEffect, useState } from 'react';
import '../styles/DashboardMainContent.css';

export default function History() {
  const [appts, setAppts] = useState([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('clinicAppointments');
      const parsed = raw ? JSON.parse(raw) : [];
      setAppts(parsed.sort((a,b) => b.id - a.id));
    } catch (e) {
      setAppts([]);
    }
  }, []);

  return (
    <main className="dashboard-main-content">
      <div className="page-header">
        <h2>Appointment History</h2>
        <p className="lead">All your past bookings are listed here. Use this to reference past visits.</p>
      </div>

      <div className="history-list">
        {appts && appts.length > 0 ? appts.map(a => (
          <div key={a.id} className="service-card">
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <div>
                <strong>{a.doctor || 'Appointment'}</strong>
                <div className="meta">{a.name} • {a.email || a.phone}</div>
              </div>
              <div className="meta">{a.datetime ? new Date(a.datetime).toLocaleString() : '—'}</div>
            </div>
            {a.notes ? <div style={{marginTop:8}}>{a.notes}</div> : null}
          </div>
        )) : (
          <div className="service-card">No appointments found.</div>
        )}
      </div>
    </main>
  );
}
