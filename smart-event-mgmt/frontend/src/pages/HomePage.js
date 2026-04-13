import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import './HomePage.css';

// ── Animated Counter ──
function Counter({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const step = Math.ceil(target / 60);
        const t = setInterval(() => {
          start = Math.min(start + step, target);
          setCount(start);
          if (start >= target) clearInterval(t);
        }, 20);
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

// ── Event Card ──
function EventCard({ event, onRegister, studentId }) {
  const isUpcoming = event.status === 'UPCOMING';
  const dateObj = new Date(event.eventDate);
  const month = dateObj.toLocaleString('default', { month: 'short' }).toUpperCase();
  const day = dateObj.getDate();
  return (
    <div className={`event-card ${!isUpcoming ? 'event-card-closed' : ''}`}>
      {event.imageUrl && (
        <div className="event-card-image" style={{ backgroundImage: `url(${event.imageUrl})` }} />
      )}
      <div className="event-card-date">
        <span className="date-month">{month}</span>
        <span className="date-day">{day}</span>
      </div>
      <div className="event-card-body">
        <div className="event-card-header">
          <h3>{event.title}</h3>
          <span className={`badge ${isUpcoming ? 'badge-upcoming' : 'badge-closed'}`}>
            {isUpcoming ? 'Open' : 'Closed'}
          </span>
        </div>
        <p className="event-desc">{event.description}</p>
        <div className="event-meta">
          <span>📍 {event.venue}</span>
          <span>👥 {event.participantCount} registered</span>
          <span>🕐 {dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
        {studentId && isUpcoming && (
          <button className="btn-register" onClick={() => onRegister(event.id)}>
            Register Now →
          </button>
        )}
        {!studentId && isUpcoming && (
          <div className="event-card-cta">Login as student to register</div>
        )}
      </div>
    </div>
  );
}

export default function HomePage({ onNavigate }) {
  const { user, role } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [stats, setStats] = useState({ totalEvents: 0, upcomingEvents: 0, totalStudents: 0, totalRegistrations: 0 });
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setHeroVisible(true), 100);
    fetchEvents();
    fetchStats();
  }, []);

  const fetchEvents = async (q = '', s = '') => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (q) params.append('query', q);
      if (s) params.append('status', s);
      const r = await fetch(`http://localhost:8080/api/events?${params}`);
      const data = await r.json();
      setEvents(data);
    } catch { setEvents([]); }
    finally { setLoading(false); }
  };

  const fetchStats = async () => {
    try {
      const r = await fetch('http://localhost:8080/api/dashboard/stats');
      const data = await r.json();
      setStats(data);
    } catch {}
  };

  const handleSearch = (e) => {
    const val = e.target.value;
    setSearch(val);
    fetchEvents(val, filter);
  };

  const handleFilter = (f) => {
    setFilter(f === filter ? '' : f);
    fetchEvents(search, f === filter ? '' : f);
  };

  const handleRegister = async (eventId) => {
    if (!user) { onNavigate('login'); return; }
    try {
      const r = await fetch('http://localhost:8080/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId: user.id, eventId })
      });
      if (r.ok) {
        alert('🎉 Successfully registered!');
        fetchEvents(search, filter);
        fetchStats();
      } else {
        const err = await r.text();
        alert(err.includes('already') ? 'You already registered for this event.' : 'Registration failed.');
      }
    } catch { alert('Connection error. Is the backend running?'); }
  };

  return (
    <div className="home-page">
      {/* ── HERO ── */}
      <section className={`hero ${heroVisible ? 'hero-visible' : ''}`}>
        <div className="hero-bg">
          <div className="hero-blob hero-blob-1" />
          <div className="hero-blob hero-blob-2" />
          <div className="hero-blob hero-blob-3" />
          <div className="hero-grid" />
        </div>
        <div className="hero-content">
          <div className="hero-tag fade-in">🎓 Smart College Event Platform</div>
          <h1 className="hero-title fade-in fade-in-1">
            Discover. Register.<br />
            <span className="gradient-text">Celebrate.</span>
          </h1>
          <p className="hero-subtitle fade-in fade-in-2">
            The all-in-one platform for college events. Register in seconds, earn certificates automatically, and never miss what's happening on campus.
          </p>
          <div className="hero-cta fade-in fade-in-3">
            <button className="btn-primary hero-btn-main" onClick={() => document.getElementById('events-section').scrollIntoView({ behavior: 'smooth' })}>
              Explore Events ↓
            </button>
            {!role && (
              <button className="btn-secondary" onClick={() => onNavigate('login')}>
                Student Login
              </button>
            )}
          </div>
          <div className="hero-stats fade-in">
            <div className="hero-stat">
              <span className="hero-stat-num"><Counter target={stats.totalEvents || 6} />+</span>
              <span className="hero-stat-label">Events</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-num"><Counter target={stats.totalStudents || 100} />+</span>
              <span className="hero-stat-label">Students</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-num"><Counter target={stats.totalRegistrations || 250} />+</span>
              <span className="hero-stat-label">Registrations</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-num">100%</span>
              <span className="hero-stat-label">Free</span>
            </div>
          </div>
        </div>
        <div className="hero-scroll-hint">
          <div className="scroll-arrow" />
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="features-section">
        <div className="section-header">
          <span className="section-tag">Why EduEvents?</span>
          <h2>Everything you need, <span className="gradient-text">in one place</span></h2>
          <p>From registration to certification — we handle it all seamlessly.</p>
        </div>
        <div className="features-grid">
          {[
            { icon: '⚡', title: 'Instant Registration', desc: 'Register for events in one click. No lengthy forms, no waiting.' },
            { icon: '🏆', title: 'Auto Certificates', desc: 'Participation certificates generated automatically when events end. Download anytime.' },
            { icon: '🔍', title: 'Smart Search', desc: 'Find events by name, venue, or department with real-time filtering.' },
            { icon: '📊', title: 'Live Dashboard', desc: 'Admins get real-time stats on registrations, participants, and events.' },
            { icon: '🔔', title: 'Event Tracking', desc: 'Track all your registered events and download certificates from one page.' },
            { icon: '🛡️', title: 'Secure & Reliable', desc: 'Duplicate registration prevention and validated data at every step.' },
          ].map((f, i) => (
            <div className="feature-card" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="how-section">
        <div className="section-header">
          <span className="section-tag">How It Works</span>
          <h2>Get started in <span className="gradient-text">3 steps</span></h2>
        </div>
        <div className="steps-grid">
          {[
            { n: '01', icon: '🔑', title: 'Login / Register', desc: 'Login with your college email or register your profile. It takes 30 seconds.' },
            { n: '02', icon: '📅', title: 'Browse & Register', desc: 'Explore upcoming events and register with a single click. Done instantly.' },
            { n: '03', icon: '🎓', title: 'Attend & Earn', desc: 'Attend the event — your certificate is automatically generated and downloadable.' },
          ].map((s, i) => (
            <div className="step-card" key={i}>
              <div className="step-number">{s.n}</div>
              <div className="step-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              {i < 2 && <div className="step-arrow">→</div>}
            </div>
          ))}
        </div>
      </section>

      {/* ── EVENTS ── */}
      <section className="events-section" id="events-section">
        <div className="section-header">
          <span className="section-tag">Live Events</span>
          <h2>Upcoming <span className="gradient-text">Events</span></h2>
          <p>Browse and register for events happening at your campus.</p>
        </div>

        {/* Search + Filter */}
        <div className="events-controls">
          <div className="search-wrap">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search events, venues, descriptions..."
              value={search}
              onChange={handleSearch}
              className="search-input"
            />
          </div>
          <div className="filter-chips">
            <button className={`filter-chip ${filter === '' ? 'active' : ''}`} onClick={() => handleFilter('')}>All</button>
            <button className={`filter-chip ${filter === 'UPCOMING' ? 'active' : ''}`} onClick={() => handleFilter('UPCOMING')}>🟢 Open</button>
            <button className={`filter-chip ${filter === 'CLOSED' ? 'active' : ''}`} onClick={() => handleFilter('CLOSED')}>🔴 Closed</button>
          </div>
        </div>

        {loading ? (
          <div className="loading-wrap">
            <div className="spinner" />
            <p>Loading events...</p>
          </div>
        ) : events.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🗓️</div>
            <h3>No events found</h3>
            <p>Try a different search or check back later.</p>
          </div>
        ) : (
          <div className="events-list">
            {events.map((ev, i) => (
              <div key={ev.id} style={{ animationDelay: `${i * 0.08}s` }} className="fade-in">
                <EventCard event={ev} onRegister={handleRegister} studentId={role === 'student' ? user?.id : null} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ── FOOTER ── */}
      <footer className="home-footer">
        <div className="footer-brand">
          <div className="nav-logo">⚡</div>
          <span>EduEvents</span>
        </div>
        <p>Built for students, by students. Smart College Event Management System.</p>
        <div className="footer-copy">© 2026 EduEvents. All rights reserved.</div>
      </footer>
    </div>
  );
}
