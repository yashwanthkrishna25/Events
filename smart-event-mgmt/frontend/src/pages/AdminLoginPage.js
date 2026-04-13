import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './LoginPage.css';

export default function AdminLoginPage({ onNavigate }) {
  const { login } = useAuth();
  const [creds, setCreds] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (creds.username === 'admin' && creds.password === 'admin123') {
        login('admin', { name: 'Administrator', username: 'admin' });
        toast.success('Welcome, Admin! 🛡️');
        onNavigate('admin');
      } else {
        toast.error('Invalid credentials. Try admin / admin123');
      }
      setLoading(false);
    }, 600);
  };

  return (
    <div className="auth-page">
      <div className="auth-bg">
        <div className="auth-blob auth-blob-1" />
        <div className="auth-blob auth-blob-2" />
      </div>
      <div className="auth-card fade-in">
        <button className="auth-back" onClick={() => onNavigate('home')}>← Back to Home</button>
        <div className="auth-logo">🛡️</div>
        <h1 className="auth-title">Admin Portal</h1>
        <p className="auth-subtitle">Sign in with your administrator credentials</p>

        <form onSubmit={handleLogin} className="auth-form">
          <div className="form-group">
            <label>Username</label>
            <input placeholder="admin" value={creds.username} onChange={e => setCreds({...creds, username: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="••••••••" value={creds.password} onChange={e => setCreds({...creds, password: e.target.value})} required />
          </div>
          <button type="submit" className="btn-primary auth-submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Access Admin Panel →'}
          </button>
          <div className="auth-demo">
            <p>Demo Credentials</p>
            <button type="button" onClick={() => setCreds({ username: 'admin', password: 'admin123' })}>
              Click to fill: admin / admin123
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
