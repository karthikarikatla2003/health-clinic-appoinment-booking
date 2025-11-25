import React, { useState } from 'react';
import '../styles/Auth.css';

export default function Login({ onLogin = () => {}, onNavigate = () => {} }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const validate = () => {
    if (!email || !password) return 'Please enter email and password.';
    // simple email check
    const re = /^\S+@\S+\.\S+$/;
    if (!re.test(email)) return 'Please enter a valid email address.';
    if (password.length < 4) return 'Password must be at least 4 characters.';
    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    const user = { name: email.split('@')[0] || 'User', email };
    onLogin(user);
  };

  return (
    <main className="auth-container full-screen auth-animated">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="brand-mark">HC</div>
          <div>
            <h2>Welcome back</h2>
            <p className="lead">Sign in to manage appointments and records</p>
          </div>
        </div>

        <div className="social-row">
          <button className="social-btn google" type="button">Sign in with Google</button>
          <button className="social-btn apple" type="button">Sign in with Apple</button>
        </div>

        <div className="divider"><span>or</span></div>

        <form onSubmit={handleSubmit} className="auth-form">
          <label className={`field ${email ? '' : ''}`}>
            <span className="field-label">Email</span>
            <input value={email} onChange={(e) => { setEmail(e.target.value); setError(''); }} type="email" />
          </label>

          <label className={`field ${password ? '' : ''}`}>
            <span className="field-label">Password</span>
            <div className="password-row">
              <input value={password} onChange={(e) => { setPassword(e.target.value); setError(''); }} type={showPassword ? 'text' : 'password'} />
              <button type="button" className="show-pass" onClick={() => setShowPassword(s => !s)}>{showPassword ? 'Hide' : 'Show'}</button>
            </div>
          </label>

          {error && <div className="error">{error}</div>}

          <button className="primary" type="submit">Sign in</button>
        </form>

        <p className="small">Don't have an account? <button type="button" className="linkish" onClick={() => onNavigate('Sign Up')}>Create one</button>.</p>
      </div>
    </main>
  );
}
