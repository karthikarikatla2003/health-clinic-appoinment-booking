import React, { useState } from 'react';
import '../styles/Auth.css';

export default function SignUp({ onSignUp = () => {}, onNavigate = () => {} }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const validate = () => {
    if (!name || !email || !password) return 'Please complete all fields.';
    const re = /^\S+@\S+\.\S+$/;
    if (!re.test(email)) return 'Please enter a valid email address.';
    if (password.length < 6) return 'Password should be at least 6 characters.';
    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    if (err) { setError(err); return; }
    const user = { name, email };
    onSignUp(user);
  };

  return (
    <main className="auth-container full-screen auth-animated">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="brand-mark">HC</div>
          <div>
            <h2>Create your account</h2>
            <p className="lead">Join Healthcare Clinic — appointments made easy</p>
          </div>
        </div>

        <div className="social-row">
          <button className="social-btn google" type="button">Continue with Google</button>
          <button className="social-btn apple" type="button">Continue with Apple</button>
        </div>

        <div className="divider"><span>or</span></div>

        <form onSubmit={handleSubmit} className="auth-form">
          <label className={`field ${name ? 'filled' : ''}`}>
            <span className="field-label">Full name</span>
            <input value={name} onChange={(e) => { setName(e.target.value); setError(''); }} type="text" />
          </label>

          <label className={`field ${email ? 'filled' : ''}`}>
            <span className="field-label">Email</span>
            <input value={email} onChange={(e) => { setEmail(e.target.value); setError(''); }} type="email" />
          </label>

          <label className={`field ${password ? 'filled' : ''}`}>
            <span className="field-label">Password</span>
            <div className="password-row">
              <input value={password} onChange={(e) => { setPassword(e.target.value); setError(''); }} type={showPassword ? 'text' : 'password'} />
              <button type="button" className="show-pass" onClick={() => setShowPassword(s => !s)}>{showPassword ? 'Hide' : 'Show'}</button>
            </div>
          </label>

          {error && <div className="error">{error}</div>}

          <button className="primary" type="submit">Create account</button>
        </form>

        <p className="small">By signing up you agree to our demo terms. Already have an account? <button type="button" className="linkish" onClick={() => onNavigate('Login')}>Sign in</button>.</p>
      </div>
    </main>
  );
}
