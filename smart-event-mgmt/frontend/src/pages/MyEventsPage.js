import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './MyEventsPage.css';

export default function MyEventsPage({ onNavigate }) {
  const { user } = useAuth();
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(null);

  useEffect(() => {
    if (user?.id) fetchMyEvents();
  }, [user]);

  const fetchMyEvents = async () => {
    try {
      const r = await fetch(`http://localhost:8080/api/registrations/student/${user.id}`);
      const data = await r.json();
      setRegistrations(data);
    } catch { toast.error('Failed to load events'); }
    finally { setLoading(false); }
  };

  const handleCancel = async (regId) => {
    if (!window.confirm('Cancel this registration?')) return;
    try {
      await fetch(`http://localhost:8080/api/registrations/${regId}`, { method: 'DELETE' });
      toast.success('Registration cancelled');
      fetchMyEvents();
    } catch { toast.error('Failed to cancel'); }
  };

  const handleDownloadCert = async (regId, eventTitle) => {
    setDownloading(regId);
    try {
      const r = await fetch(`http://localhost:8080/api/registrations/${regId}/certificate`);
      if (!r.ok) throw new Error('Failed');
      const blob = await r.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = `certificate_${eventTitle.replace(/\s+/g,'_')}.pdf`;
      a.click(); URL.revokeObjectURL(url);
      toast.success('Certificate downloaded! 🎓');
    } catch { toast.error('Certificate download failed'); }
    finally { setDownloading(null); }
  };

  const isEventPast = (dateStr) => new Date(dateStr) < new Date();

  return (
    <div className="myevents-page page-content">
      <div className="myevents-container">
        {/* Header */}
        <div className="myevents-header">
          <div>
            <button className="auth-back" onClick={() => onNavigate && onNavigate('home')}>← Back to Home</button>
            <h1 className="myevents-title">My Events</h1>
            <p className="myevents-subtitle">Welcome, <strong>{user?.name}</strong> · {registrations.length} registration{registrations.length !== 1 ? 's' : ''}</p>
          </div>
          <div className="myevents-avatar">{user?.name?.[0]?.toUpperCase()}</div>
        </div>

        {/* Student Info Card */}
        <div className="student-info-card">
          <div className="info-item"><span className="info-label">Email</span><span className="info-value">{user?.email}</span></div>
          <div className="info-item"><span className="info-label">Roll No</span><span className="info-value">{user?.rollNumber}</span></div>
          <div className="info-item"><span className="info-label">Department</span><span className="info-value">{user?.department}</span></div>
          <div className="info-item"><span className="info-label">Year</span><span className="info-value">{user?.year}</span></div>
        </div>

        {loading ? (
          <div className="loading-wrap"><div className="spinner" /><p>Loading your events...</p></div>
        ) : registrations.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📅</div>
            <h3>No registrations yet</h3>
            <p>Go back to home and register for upcoming events.</p>
            <button className="btn-primary" style={{marginTop:20}} onClick={() => onNavigate && onNavigate('home')}>Browse Events →</button>
          </div>
        ) : (
          <div className="myevents-list">
            {registrations.map((reg) => {
              const isClosed = reg.eventStatus === 'CLOSED';
              const eventDate = new Date(reg.eventDate);
              return (
                <div key={reg.id} className="myevent-card">
                  <div className="myevent-icon">{isClosed ? '🎓' : '📅'}</div>
                  <div className="myevent-body">
                    <div className="myevent-top">
                      <h3>{reg.eventTitle}</h3>
                      <span className={`badge ${isClosed ? 'badge-closed' : 'badge-upcoming'}`}>
                        {isClosed ? 'Completed' : 'Upcoming'}
                      </span>
                    </div>
                    <div className="myevent-meta">
                      <span>📅 Date: {eventDate.toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' })}</span>
                      <span style={{marginLeft:'16px'}}>🔗 ID: #{reg.id}</span>
                    </div>
                    {isClosed && (
                      <div className="cert-banner">
                        <span>🎓 Your Certificate is Ready!</span>
                        <button
                          className="btn-success btn-sm"
                          onClick={() => handleDownloadCert(reg.id, reg.eventTitle)}
                          disabled={downloading === reg.id}
                        >
                          {downloading === reg.id ? '⏳ Processing...' : '⬇ Download PDF'}
                        </button>
                      </div>
                    )}
                  </div>
                  <div className="myevent-actions">
                    {!isClosed && (
                      <button className="btn-secondary btn-sm" onClick={() => handleCancel(reg.id)}>Cancel Registration</button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
