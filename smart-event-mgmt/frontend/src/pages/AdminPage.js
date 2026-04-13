import React, { useEffect, useState, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import {
  getAllEvents, createEvent, updateEvent, deleteEvent, closeEvent,
  getDashboardStats, getParticipantsByEvent, getAllStudents
} from '../services/api';
import './AdminPage.css';

export default function AdminPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState('dashboard'); // dashboard | events | students
  const [events, setEvents] = useState([]);
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState({ totalEvents: 0, upcomingEvents: 0, closedEvents: 0, totalStudents: 0, totalRegistrations: 0 });
  const [loading, setLoading] = useState(true);

  // Modals
  const [showForm, setShowForm] = useState(false);
  const [editEvent, setEditEvent] = useState(null);
  const [showParticipants, setShowParticipants] = useState(false);
  const [participants, setParticipants] = useState([]);
  const [participantEvent, setParticipantEvent] = useState(null);

  // Form
  const [form, setForm] = useState({ title: '', description: '', eventDate: '', venue: '', imageUrl: '' });
  const [submitting, setSubmitting] = useState(false);

  const fetchAllData = useCallback(async () => {
    try {
      setLoading(true);
      const [evs, sts, stts] = await Promise.all([
        getAllEvents(),
        getAllStudents(),
        getDashboardStats()
      ]);
      setEvents(evs.data || []);
      setStudents(sts.data || []);
      setStats(stts.data || { totalEvents: 0, upcomingEvents: 0, closedEvents: 0, totalStudents: 0, totalRegistrations: 0 });
    } catch (err) {
      toast.error('Failed to refresh data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  const handleOpenCreate = () => {
    setEditEvent(null);
    setForm({ title: '', description: '', eventDate: '', venue: '', imageUrl: '' });
    setShowForm(true);
  };

  const handleOpenEdit = (ev) => {
    setEditEvent(ev);
    // Format date for datetime-local
    const dt = new Date(ev.eventDate);
    const dateStr = dt.toISOString().slice(0, 16);
    setForm({ title: ev.title, description: ev.description, eventDate: dateStr, venue: ev.venue, imageUrl: ev.imageUrl || '' });
    setShowForm(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.eventDate || !form.venue) return toast.error('Fill required fields');
    
    setSubmitting(true);
    try {
      if (editEvent) {
        await updateEvent(editEvent.id, form);
        toast.success('Event updated successfully');
      } else {
        await createEvent(form);
        toast.success('Event created! 🎉');
      }
      setShowForm(false);
      fetchAllData();
    } catch (err) {
      toast.error('Operation failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this event?')) return;
    try {
      await deleteEvent(id);
      toast.success('Event deleted');
      fetchAllData();
    } catch {
      toast.error('Delete failed');
    }
  };

  const handleClose = async (id) => {
    try {
      await closeEvent(id);
      toast.success('Event closed. Certificates generated!');
      fetchAllData();
    } catch {
      toast.error('Action failed');
    }
  };

  const handleViewParticipants = async (ev) => {
    try {
      const res = await getParticipantsByEvent(ev.id);
      setParticipants(res.data);
      setParticipantEvent(ev);
      setShowParticipants(true);
    } catch {
      toast.error('Failed to load participants');
    }
  };

  return (
    <div className="admin-page page-content fade-in">
      <div className="admin-container">
        {/* Header */}
        <div className="admin-header-row">
          <div>
            <h1 className="admin-title">Admin Dashboard</h1>
            <p className="admin-subtitle">Manage campus events and student registrations</p>
          </div>
          <button className="btn-primary" onClick={handleOpenCreate}>
            + Create New Event
          </button>
        </div>

        {/* Stats Grid */}
        <div className="admin-stats-grid">
          <div className="admin-stat-card">
            <div className="stat-card-icon">🎪</div>
            <div className="stat-card-info">
              <span className="stat-card-val">{stats.totalEvents}</span>
              <span className="stat-card-label">Total Events</span>
            </div>
          </div>
          <div className="admin-stat-card">
            <div className="stat-card-icon green">📅</div>
            <div className="stat-card-info">
              <span className="stat-card-val">{stats.upcomingEvents}</span>
              <span className="stat-card-label">Active Events</span>
            </div>
          </div>
          <div className="admin-stat-card">
            <div className="stat-card-icon blue">👥</div>
            <div className="stat-card-info">
              <span className="stat-card-val">{stats.totalStudents}</span>
              <span className="stat-card-label">Total Students</span>
            </div>
          </div>
          <div className="admin-stat-card">
            <div className="stat-card-icon gold">📝</div>
            <div className="stat-card-info">
              <span className="stat-card-val">{stats.totalRegistrations}</span>
              <span className="stat-card-label">Registrations</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="admin-tabs">
          <button className={tab === 'dashboard' ? 'active' : ''} onClick={() => setTab('dashboard')}>
            Overview
          </button>
          <button className={tab === 'events' ? 'active' : ''} onClick={() => setTab('events')}>
            Events List
          </button>
          <button className={tab === 'students' ? 'active' : ''} onClick={() => setTab('students')}>
            Students
          </button>
        </div>

        {loading ? (
          <div className="loading-wrap"><div className="spinner" /></div>
        ) : (
          <div className="admin-content-area card glass-card">
            
            {tab === 'dashboard' && (
              <div className="admin-overview">
                <h3>Recent Events</h3>
                <div className="table-responsive">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Title</th>
                        <th>Date</th>
                        <th>Venue</th>
                        <th>Status</th>
                        <th>Participants</th>
                      </tr>
                    </thead>
                    <tbody>
                      {events.slice(0, 5).map(ev => (
                        <tr key={ev.id}>
                          <td><strong>{ev.title}</strong></td>
                          <td>{format(new Date(ev.eventDate), 'dd MMM yyyy')}</td>
                          <td>{ev.venue}</td>
                          <td>
                            <span className={`badge ${ev.status === 'UPCOMING' ? 'badge-upcoming' : 'badge-closed'}`}>
                              {ev.status}
                            </span>
                          </td>
                          <td className="text-center">{ev.participantCount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {tab === 'events' && (
              <div className="admin-events-list">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Event Details</th>
                      <th>Date & Location</th>
                      <th>Status</th>
                      <th>Registrations</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {events.map(ev => (
                      <tr key={ev.id}>
                        <td>
                          <div className="event-cell-main">{ev.title}</div>
                          <div className="event-cell-sub">{ev.description?.slice(0, 50)}...</div>
                        </td>
                        <td>
                          <div className="date-cell">{format(new Date(ev.eventDate), 'dd MMM, hh:mm a')}</div>
                          <div className="venue-cell">{ev.venue}</div>
                        </td>
                        <td>
                          <span className={`badge ${ev.status === 'UPCOMING' ? 'badge-upcoming' : 'badge-closed'}`}>
                            {ev.status}
                          </span>
                        </td>
                        <td>
                          <button className="btn-text-link" onClick={() => handleViewParticipants(ev)}>
                            {ev.participantCount} registered
                          </button>
                        </td>
                        <td>
                          <div className="admin-actions">
                            <button className="btn-sm" onClick={() => handleOpenEdit(ev)} title="Edit">✏️</button>
                            {ev.status === 'UPCOMING' && (
                              <button className="btn-sm" onClick={() => handleClose(ev.id)} title="Close & Certificate">🔒</button>
                            )}
                            <button className="btn-sm btn-danger-text" onClick={() => handleDelete(ev.id)} title="Delete">🗑️</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === 'students' && (
              <div className="admin-students-list">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Student Name</th>
                      <th>Roll Number</th>
                      <th>Department</th>
                      <th>Year</th>
                      <th>Registrations</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map(s => (
                      <tr key={s.id}>
                        <td>
                          <div className="student-cell-name">{s.name}</div>
                          <div className="student-cell-email">{s.email}</div>
                        </td>
                        <td><code>{s.rollNumber}</code></td>
                        <td>{s.department}</td>
                        <td className="text-center">{s.year}</td>
                        <td className="text-center">{s.eventsRegistered}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2>{editEvent ? 'Edit Event' : 'Create Event'}</h2>
              <button className="modal-close" onClick={() => setShowForm(false)}>✕</button>
            </div>
            <form onSubmit={handleFormSubmit} className="admin-form">
              <div className="form-group">
                <label>Event Title</label>
                <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} required placeholder="e.g. Annual Sports Meet" />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows={3} placeholder="Describe the event..." />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Date & Time</label>
                  <input type="datetime-local" value={form.eventDate} onChange={e => setForm({...form, eventDate: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label>Venue</label>
                  <input value={form.venue} onChange={e => setForm({...form, venue: e.target.value})} required placeholder="e.g. Main Hall" />
                </div>
              </div>
              <div className="form-group">
                <label>Image URL (Optional)</label>
                <input value={form.imageUrl} onChange={e => setForm({...form, imageUrl: e.target.value})} placeholder="https://source.unsplash.com/random" />
              </div>
              <button className="btn-primary auth-submit" disabled={submitting}>
                {submitting ? 'Saving...' : editEvent ? 'Update Event' : 'Create Event'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Participants Modal */}
      {showParticipants && participantEvent && (
        <div className="modal-overlay">
          <div className="modal" style={{maxWidth:600}}>
            <div className="modal-header">
              <h2>Participants — {participantEvent.title}</h2>
              <button className="modal-close" onClick={() => setShowParticipants(false)}>✕</button>
            </div>
            <div className="participants-modal-list">
              {participants.length === 0 ? (
                <p className="no-data">No registrations for this event yet.</p>
              ) : (
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Roll Number</th>
                      <th>Registered On</th>
                    </tr>
                  </thead>
                  <tbody>
                    {participants.map(p => (
                      <tr key={p.id}>
                        <td>
                          <strong>{p.studentName}</strong><br/>
                          <small>{p.studentEmail}</small>
                        </td>
                        <td><code>{p.rollNumber}</code></td>
                        <td>{format(new Date(p.registeredAt), 'dd MMM, hh:mm a')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
