import './styles/App.css';
import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardMainContent from './components/DashboardMainContent';
import Services from './components/Services';
import Doctors from './components/Doctors';
import Appointment from './components/Appointment';
import Login from './components/Login';
import SignUp from './components/SignUp';
import History from './components/History';
import Footer from './components/Footer';

function App() {
  // initialize user from localStorage so auth persists across refresh
  const stored = typeof window !== 'undefined' ? localStorage.getItem('clinicUser') : null;
  const initialUser = stored ? JSON.parse(stored) : null;

  const [user, setUser] = useState(initialUser); // simple auth state
  // start on Home if already logged-in, otherwise default to Sign Up (previous behavior)
  const [page, setPage] = useState(initialUser ? 'Home' : 'Sign Up');
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [prefill, setPrefill] = useState(null);
  const storedAppts = typeof window !== 'undefined' ? localStorage.getItem('clinicAppointments') : null;
  const initialAppts = storedAppts ? JSON.parse(storedAppts) : [];
  const [appointments, setAppointments] = useState(initialAppts);

  const addAppointment = (appt) => {
    setAppointments((prev) => {
      const next = [...prev, appt];
      localStorage.setItem('clinicAppointments', JSON.stringify(next));
      return next;
    });
  };

  const renderPage = () => {
    switch (page) {
      case 'Home':
        return <DashboardMainContent onNavigate={setPage} setSelectedDoctor={setSelectedDoctor} setPrefill={setPrefill} appointments={appointments} />;
      case 'Services':
        return <Services />;
      case 'Doctors':
        return <Doctors onBook={(d) => { setSelectedDoctor(d); setPrefill(null); setPage('Book Appointment'); }} />;
      case 'Book Appointment':
        // require login to book
        return user ? <Appointment user={user} selectedDoctor={selectedDoctor} prefill={prefill} setPrefill={setPrefill} onBook={addAppointment} onNavigate={setPage} /> : <Login onLogin={(u) => { setUser(u); setPage('Book Appointment'); }} onNavigate={setPage} />;
      case 'History':
        return <History />;
      case 'Login':
        return <Login onLogin={(u) => { setUser(u); setPage('Home'); }} onNavigate={setPage} />;
      case 'Sign Up':
        return <SignUp onSignUp={(u) => { setUser(u); setPage('Home'); }} onNavigate={setPage} />;
      default:
        return <DashboardMainContent />;
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('clinicUser');
    // After logout, go to the Login page so the header shows the Login button
    setPage('Login');
  };

  // persist user to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('clinicUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('clinicUser');
    }
  }, [user]);

  // For auth pages we render full-screen without sidebar to give a focused experience
  const authOnly = page === 'Sign Up' || page === 'Login';
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen((s) => !s);
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="app" style={{ height: '100vh' }}>
      {!authOnly && <Sidebar onNavigate={(p) => { setPage(p); closeSidebar(); }} active={page} isOpen={sidebarOpen} onClose={closeSidebar} />}
      <div className="main-content" style={{ flex: 1 }}>
        {!authOnly && <Header phone="(+91) 123-4567" user={user} onLogout={handleLogout} onNavigate={setPage} active={page} onToggleSidebar={toggleSidebar} />}
        {renderPage()}
        {!authOnly && <Footer />}
      </div>
    </div>
  );
}

export default App;
