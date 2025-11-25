// src/components/DashboardMainContent.js (Home)

import React, { useState, useEffect } from 'react';
import '../styles/DashboardMainContent.css';

const specialtiesData = {
  Cardiology: {
    description: 'Heart and vascular care: diagnosis, ECG, stress testing, and follow-up.',
    doctors: [
      { name: 'Ms. srinitha', availability: 'Mon, Wed, Fri — 9:00-13:00', bio: 'Expert in interventional cardiology with 10+ years experience.' },
      { name: 'Dr. sai', availability: 'Tue, Thu — 10:00-16:00', bio: 'Specialist in heart failure and transplant evaluation.' },
    ],
  },
  Dentistry: {
    description: 'Oral health services including preventative care and restorations.',
    doctors: [
      { name: 'Dr. karthik', availability: 'Tue, Thu — 10:00-16:00', bio: 'General dentist focused on patient comfort and modern techniques.' },
    ],
  },
  Physiotherapy: {
    description: 'Physical therapy to restore movement and manage pain after injury.',
    doctors: [
      { name: 'Ms. sirisha', availability: 'Mon-Fri — 9:00-15:00', bio: 'Licensed physiotherapist with sports rehab focus.' },
    ],
  },
  Pediatrics: {
    description: 'Child health care from newborns to adolescents.',
    doctors: [
      { name: 'Ms. Poojitha', availability: 'Mon-Fri — 14:00-18:00', bio: 'Pediatrician with special interest in growth and development.' },
    ],
  },
  Dermatology: {
    description: 'Skin care, acne, rashes, and minor dermatological procedures.',
    doctors: [
      { name: 'Ms. Manasa', availability: 'Wed, Fri — 11:00-16:00', bio: 'Dermatologist experienced in cosmetic and medical dermatology.' },
    ],
  },
};

const DashboardMainContent = ({ onNavigate = () => {}, setSelectedDoctor = () => {}, setPrefill = () => {}, appointments = [] }) => {
  const [selected, setSelected] = useState(null);
  const [spotIndex, setSpotIndex] = useState(0);

  // build a flat list of doctors for the spotlight carousel
  const doctorList = Object.keys(specialtiesData).flatMap((spec) => (
    specialtiesData[spec].doctors.map((d) => ({ ...d, specialty: spec }))
  ));

  useEffect(() => {
    if (!doctorList.length) return undefined;
    const id = setInterval(() => setSpotIndex((s) => (s + 1) % doctorList.length), 4800);
    return () => clearInterval(id);
  }, [doctorList.length]);

  const specialties = Object.keys(specialtiesData);

  // Calendar state and helpers
  const today = new Date();
  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const [calendarMonth, setCalendarMonth] = useState({ month: today.getMonth(), year: today.getFullYear() });
  const [selectedDay, setSelectedDay] = useState(null);

  // normalize month/year when month index goes out of bounds
  useEffect(() => {
    const { month, year } = calendarMonth;
    if (month > 11) {
      setCalendarMonth({ month: 0, year: year + 1 });
    } else if (month < 0) {
      setCalendarMonth({ month: 11, year: year - 1 });
    }
  }, [calendarMonth]);

  const gotoToday = () => {
    setCalendarMonth({ month: today.getMonth(), year: today.getFullYear() });
    setSelectedDay({ year: today.getFullYear(), month: today.getMonth(), date: today.getDate() });
  };

  const openDay = (cell) => {
    setSelectedDay(cell);
  };

  const daysInMonth = (y, m) => new Date(y, m + 1, 0).getDate();

  const renderCalendarDays = () => {
    const { month, year } = calendarMonth;
    const first = new Date(year, month, 1);
    const startWeekday = first.getDay(); // 0..6
    const prevMonth = month - 1 < 0 ? 11 : month - 1;
    const prevYear = month - 1 < 0 ? year - 1 : year;
    const prevMonthDays = daysInMonth(prevYear, prevMonth);
    const currentMonthDays = daysInMonth(year, month);

    const cells = [];
    // previous month's tail
    for (let i = 0; i < startWeekday; i += 1) {
      const date = prevMonthDays - (startWeekday - 1) + i;
      const cell = { year: prevYear, month: prevMonth, date, inMonth: false };
      cells.push(cell);
    }
    // current month
    for (let d = 1; d <= currentMonthDays; d += 1) {
      cells.push({ year, month, date: d, inMonth: true });
    }
    // next month fill
    const nextMonth = month + 1 > 11 ? 0 : month + 1;
    const nextYear = month + 1 > 11 ? year + 1 : year;
    while (cells.length % 7 !== 0) {
      const date = cells.length - (startWeekday + currentMonthDays) + 1;
      cells.push({ year: nextYear, month: nextMonth, date, inMonth: false });
    }
    // ensure we have 6 rows (42 cells)
    while (cells.length < 42) {
      const last = cells[cells.length - 1];
      const nextDate = last.date + 1;
      let m = last.month;
      let y = last.year;
      // if last was in next month adjust accordingly
      if (!last.inMonth && last.month === nextMonth) {
        // continue
      }
      cells.push({ year: y, month: m, date: nextDate, inMonth: false });
    }
    return cells;
  };

  const selectSpecialty = (s) => {
    setSelected(s);
  };

  const book = (doc) => {
    setSelectedDoctor(doc);
    // clear any calendar prefill when booking a specific doctor
    setPrefill(null);
    onNavigate('Book Appointment');
  };

  const toDateTimeLocal = (y, m, d, hour = 9, minute = 0) => {
    const pad = (n) => String(n).padStart(2, '0');
    const mm = m + 1;
    return `${y}-${pad(mm)}-${pad(d)}T${pad(hour)}:${pad(minute)}`;
  };

  return (
    <main className="dashboard-main-content">
      <section className="hero">
        <div>
          <h1>Healthcare Clinic</h1>
          <p className="lead">Compassionate care. Trusted specialists. Easy appointments.</p>
          <div className="emergency">
            <strong>Emergency / Urgent:</strong>
            <a href="tel:+15551234567"> (555) 123-4567</a>
          </div>
        </div>
      </section>

      {/* quick stats and features */}
      <section className="stats-features">
        <div className="stats-row">
          <div className="stat">
            <div className="stat-value">{appointments ? appointments.length : 0}</div>
            <div className="stat-label">Appointments</div>
          </div>
          <div className="stat">
            <div className="stat-value">{Math.max(120, 120)}</div>
            <div className="stat-label">Patients Today</div>
          </div>
          <div className="stat">
            <div className="stat-value">10 min</div>
            <div className="stat-label">Avg Wait</div>
          </div>
        </div>

        <div className="features">
          <div className="feature-card">Teleconsult<hr/>Video visits with specialists</div>
          <div className="feature-card">Lab Tests<hr/>On-site and home sample collection</div>
          <div className="feature-card">Insurance<hr/>Most major plans accepted</div>
          <div className="feature-card">24/7 Emergency<hr/>Call anytime for urgent care</div>
        </div>
      </section>

      <section className="specialties">
        <h2>Our Specialties</h2>
        <ul>
          {specialties.map((s) => (
            <li key={s}>
              <button className="specialty-btn" onClick={() => selectSpecialty(s)}>{s}</button>
            </li>
          ))}
        </ul>

        {selected && (
          <div className="specialty-details">
            <h3>{selected}</h3>
            <p className="spec-desc">{specialtiesData[selected].description}</p>

            <div className="doctors-for-specialty">
              {specialtiesData[selected].doctors.map((d) => (
                <div className="doctor-card" key={d.name}>
                  <div>
                    <h4>{d.name}</h4>
                    <p className="specialty">{selected}</p>
                    <p className="availability">{d.availability}</p>
                    <p className="bio">{d.bio}</p>
                  </div>
                  <div>
                    <button className="primary" onClick={() => book(d)}>Book</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* spotlight carousel */}
      {doctorList.length > 0 && (
        <section className="spotlight">
          <div className="spotlight-card">
            <div className="spot-left">
              <h3>Doctor Spotlight</h3>
              <h4>{doctorList[spotIndex].name}</h4>
              <div className="meta">{doctorList[spotIndex].specialty} • {doctorList[spotIndex].availability}</div>
              <p className="bio">{doctorList[spotIndex].bio}</p>
              <div className="spot-actions">
                <button className="primary" onClick={() => { setSelectedDoctor(doctorList[spotIndex]); onNavigate('Book Appointment'); }}>Book Appointment</button>
                <button className="secondary" onClick={() => { setSelected(doctorList[spotIndex].specialty); }}>View {doctorList[spotIndex].specialty}</button>
              </div>
            </div>
            <div className="spot-right">
              <div className="avatar-placeholder">{doctorList[spotIndex].name.split(' ').map(n=>n[0]).slice(0,2).join('')}</div>
            </div>
          </div>
          <div className="spot-dots">
            {doctorList.map((_, i) => (
              <button key={i} className={`dot ${i === spotIndex ? 'active' : ''}`} onClick={() => setSpotIndex(i)} aria-label={`Show doctor ${i+1}`} />
            ))}
          </div>
        </section>
      )}

      <section className="calendar-schedule">
        <div className="calendar-card">
          <div className="calendar-header">
            <h3>📅 Calendar</h3>
            <p className="month-label">November 2025</p>
          </div>

          <div className="calendar-controls">
            <button className="secondary" onClick={() => setCalendarMonth((m) => ({ month: m.month - 1, year: m.year }))}>&larr;</button>
            <div className="calendar-title">{monthNames[calendarMonth.month]} {calendarMonth.year}</div>
            <div>
              <button className="secondary" onClick={() => setCalendarMonth((m) => ({ month: m.month + 1, year: m.year }))}>&rarr;</button>
              <button className="secondary" onClick={() => gotoToday()} style={{marginLeft:8}}>Today</button>
            </div>
          </div>

          <div className="calendar-grid">
            {/* weekday headers */}
            {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => <div className="cal-day-header" key={d}>{d}</div>)}
            {renderCalendarDays().map((cell, idx) => {
              const matching = appointments.filter(a => {
                if (!a.datetime) return false;
                const d = new Date(a.datetime);
                return d.getFullYear() === cell.year && d.getMonth() === cell.month && d.getDate() === cell.date;
              });
              const isToday = cell.year === today.getFullYear() && cell.month === today.getMonth() && cell.date === today.getDate();
              const isSelected = selectedDay && selectedDay.year === cell.year && selectedDay.month === cell.month && selectedDay.date === cell.date;
              return (
                <div key={idx} className={`cal-day ${cell.inMonth ? '' : 'other-month'} ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''} ${matching.length ? 'has-appointment' : ''}`} onClick={() => openDay(cell)}>
                  <span className="day-num">{cell.date}</span>
                  {matching.length ? <span className="badge">{matching.length}</span> : null}
                </div>
              );
            })}
          </div>
        </div>

        <aside className="upcoming-card">
          {selectedDay ? (
            <div>
              <h3>Appointments on {new Date(selectedDay.year, selectedDay.month, selectedDay.date).toLocaleDateString()}</h3>
              <ul className="upcoming-list">
                {appointments.filter(a => {
                  if (!a.datetime) return false;
                  const d = new Date(a.datetime);
                  return d.getFullYear() === selectedDay.year && d.getMonth() === selectedDay.month && d.getDate() === selectedDay.date;
                }).map(a => (
                  <li key={a.id}>
                    <strong>{a.doctor || 'Appointment'}</strong>
                    <div className="meta">{new Date(a.datetime).toLocaleString()}</div>
                  </li>
                ))}
                {appointments.filter(a => a.datetime && (() => { const d = new Date(a.datetime); return d.getFullYear() === selectedDay.year && d.getMonth() === selectedDay.month && d.getDate() === selectedDay.date; })()).length === 0 && (
                  <li>No appointments for this day.</li>
                )}
              </ul>
              <div style={{marginTop:12}}>
                <button className="primary" onClick={() => {
                  const dtStr = toDateTimeLocal(selectedDay.year, selectedDay.month, selectedDay.date, 9, 0);
                  setPrefill(dtStr);
                  onNavigate('Book Appointment');
                }}>Book for this day</button>
              </div>
            </div>
          ) : (
            <div>
              <h3>Upcoming Schedule</h3>
              <ul className="upcoming-list">
                {/** Render appointments passed via `appointments` prop if available */}
                {appointments && appointments.length > 0 ? (
                  appointments
                    .map(a => ({ ...a, dateObj: a.datetime ? new Date(a.datetime) : null }))
                    .filter(a => a.dateObj)
                    .sort((x, y) => x.dateObj - y.dateObj)
                    .slice(0, 6)
                    .map(a => (
                      <li key={a.id}>
                        <strong>{a.doctor || 'Appointment'}</strong>
                        <div className="meta">{a.dateObj.toLocaleString()}</div>
                      </li>
                    ))
                ) : (
                  <>
                    <li>
                      <strong>Dental Check</strong>
                      <div className="meta">Mon • 09:00 AM</div>
                    </li>
                    <li>
                      <strong>Physiotherapy</strong>
                      <div className="meta">Tue • 11:00 AM</div>
                    </li>
                    <li>
                      <strong>Cardiology Visit</strong>
                      <div className="meta">Fri • 02:00 PM</div>
                    </li>
                  </>
                )}
              </ul>
            </div>
          )}
        </aside>
      </section>
    </main>
  );
};

export default DashboardMainContent;
