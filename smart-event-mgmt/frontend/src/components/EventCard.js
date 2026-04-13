// src/components/EventCard.js
import React from 'react';
import { format } from 'date-fns';
import './EventCard.css';

export default function EventCard({ event, onRegister, onViewParticipants, isAdmin, isRegistered }) {
  const formattedDate = event.eventDate
    ? format(new Date(event.eventDate), 'dd MMM yyyy • hh:mm a')
    : 'TBD';

  return (
    <div className="event-card card card-hover">
      {/* Color bar top */}
      <div className={`event-card-bar ${event.status === 'UPCOMING' ? 'bar-upcoming' : 'bar-closed'}`} />

      <div className="event-card-body">
        {/* Header row */}
        <div className="event-card-header">
          <span className={`badge ${event.status === 'UPCOMING' ? 'badge-upcoming' : 'badge-closed'}`}>
            {event.status === 'UPCOMING' ? '🟢 Upcoming' : '🔴 Closed'}
          </span>
          <span className="event-participants">
            👥 {event.participantCount} registered
          </span>
        </div>

        {/* Title */}
        <h3 className="event-title">{event.title}</h3>

        {/* Description */}
        <p className="event-desc">{event.description}</p>

        {/* Meta info */}
        <div className="event-meta">
          <div className="meta-item">
            <span className="meta-icon">📅</span>
            <span>{formattedDate}</span>
          </div>
          <div className="meta-item">
            <span className="meta-icon">📍</span>
            <span>{event.venue}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="event-actions">
          {isAdmin ? (
            <button
              className="btn btn-outline btn-sm"
              onClick={() => onViewParticipants(event)}
            >
              👥 View Participants
            </button>
          ) : (
            isRegistered ? (
              <button className="btn btn-success btn-sm" disabled>
                ✅ Registered
              </button>
            ) : (
              <button
                className="btn btn-primary btn-sm"
                disabled={event.status === 'CLOSED'}
                onClick={() => onRegister && onRegister(event)}
              >
                {event.status === 'CLOSED' ? '🔒 Closed' : '🚀 Register Now'}
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}
