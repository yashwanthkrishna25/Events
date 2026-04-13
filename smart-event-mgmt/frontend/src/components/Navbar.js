import React from 'react';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar({ onNavigate, currentPage }) {
  const { role, user, logout } = useAuth();

  return (
    <nav className="navbar fade-in">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo" onClick={() => onNavigate('home')}>
          <div className="logo-box">⚡</div>
          <span className="logo-text">EduEvents</span>
        </div>

        {/* Links */}
        <div className="navbar-menu">
          <button 
            className={`nav-btn ${currentPage === 'home' ? 'active' : ''}`} 
            onClick={() => onNavigate('home')}
          >
            Explore
          </button>
          
          {role === 'student' && (
            <button 
              className={`nav-btn ${currentPage === 'my-events' ? 'active' : ''}`} 
              onClick={() => onNavigate('my-events')}
            >
              My Events
            </button>
          )}

          {role === 'admin' && (
            <button 
              className={`nav-btn ${currentPage === 'admin' ? 'active' : ''}`} 
              onClick={() => onNavigate('admin')}
            >
              Dashboard
            </button>
          )}
        </div>

        {/* Auth Actions */}
        <div className="navbar-actions">
          {!role ? (
            <>
              <button className="nav-link-btn" onClick={() => onNavigate('login')}>Student Login</button>
              <button className="btn-primary nav-cta" onClick={() => onNavigate('admin-login')}>Admin Login →</button>
            </>
          ) : (
            <div className="user-profile">
              <div className="user-details">
                <span className="user-role-label">{role === 'admin' ? 'Administrator' : 'Student'}</span>
                <span className="user-display-name">{user?.name || 'User'}</span>
              </div>
              <button className="logout-icon-btn" onClick={logout} title="Logout">
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
