import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './LoginPage.css';

export default function LoginPage({ onNavigate }) {
  const { login } = useAuth();
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  
  // Login State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');

  // Register State
  const [form, setForm] = useState({ 
    name: '', email: '', rollNumber: '', department: '', year: '1st', password: '' 
  });
  
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!loginEmail.trim() || !loginPass) return toast.error('Enter email and password');
    setLoading(true);
    try {
      const r = await fetch('http://localhost:8080/api/students/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail.trim(), password: loginPass })
      });
      
      if (!r.ok) {
        throw new Error('Invalid email or password');
      }
      
      const student = await r.json();
      login('student', student);
      toast.success(`Welcome back, ${student.name}! 🎉`);
      onNavigate('home');
    } catch (err) {
      toast.error(err.message || 'Login failed. Check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.rollNumber || !form.department || !form.password) {
      return toast.error('Please fill all fields');
    }
    setLoading(true);
    try {
      const r = await fetch('http://localhost:8080/api/students/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (!r.ok) {
        const err = await r.text();
        throw new Error(err.includes('already') ? 'Email already registered!' : 'Registration failed');
      }
      const student = await r.json();
      login('student', student);
      toast.success(`Welcome to EduEvents, ${student.name}! 🎉`);
      onNavigate('home');
    } catch (err) {
      toast.error(err.message || 'Could not register. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemo = (email, pass) => {
    setLoginEmail(email);
    setLoginPass(pass);
  };

  return (
    <div className="auth-page">
      <div className="auth-bg">
        <div className="auth-blob auth-blob-1" />
        <div className="auth-blob auth-blob-2" />
      </div>
      <div className="auth-card fade-in">
        <button className="auth-back" onClick={() => onNavigate('home')}>← Back to Home</button>
        <div className="auth-logo">⚡</div>
        <h1 className="auth-title">
          {mode === 'login' ? 'Welcome Back' : 'Join EduEvents'}
        </h1>
        <p className="auth-subtitle">
          {mode === 'login' ? 'Sign in with your credentials' : 'Register your student profile'}
        </p>
        <div className="auth-tabs">
          <button className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>Login</button>
          <button className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>Register</button>
        </div>

        {mode === 'login' ? (
          <form onSubmit={handleLogin} className="auth-form">
            <div className="form-group">
              <label>College Email</label>
              <input 
                type="email" 
                placeholder="arjun.sharma@college.edu" 
                value={loginEmail} 
                onChange={e => setLoginEmail(e.target.value)} 
                required 
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                value={loginPass} 
                onChange={e => setLoginPass(e.target.value)} 
                required 
              />
            </div>
            <button type="submit" className="btn-primary auth-submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In →'}
            </button>
            <div className="auth-demo">
              <p>Test Account (Password: ksrm):</p>
              <button type="button" onClick={() => handleDemo('arjun.sharma@college.edu', 'ksrm')}>
                Arjun Sharma
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="auth-form">
            <div className="form-group">
              <label>Full Name</label>
              <input placeholder="Arjun Sharma" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>College Email</label>
              <input type="email" placeholder="you@college.edu" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" placeholder="Create a password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Roll Number</label>
                <input placeholder="CS2021001" value={form.rollNumber} onChange={e => setForm({...form, rollNumber: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Year</label>
                <select value={form.year} onChange={e => setForm({...form, year: e.target.value})}>
                  {['1st','2nd','3rd','4th'].map(y => <option key={y}>{y}</option>)}
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Department</label>
              <input placeholder="Computer Science" value={form.department} onChange={e => setForm({...form, department: e.target.value})} required />
            </div>
            <button type="submit" className="btn-primary auth-submit" disabled={loading}>
              {loading ? 'Registering...' : 'Create Account →'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
