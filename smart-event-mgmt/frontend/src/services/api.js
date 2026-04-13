// src/services/api.js
// Central Axios configuration — all API calls go through here

import axios from 'axios';

// Base URL pointing to Spring Boot backend
const API = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' },
});

// ── Events ──────────────────────────────────────────
export const getAllEvents = (query = '', status = '') =>
  API.get('/events', { params: { query, status } });

export const getEventById = (id) => API.get(`/events/${id}`);

export const createEvent = (data) => API.post('/events', data);

export const updateEvent = (id, data) => API.put(`/events/${id}`, data);

export const deleteEvent = (id) => API.delete(`/events/${id}`);

export const closeEvent = (id) => API.put(`/events/${id}/close`);

// ── Students ─────────────────────────────────────────
export const registerStudent = (data) => API.post('/students/register', data);

export const getAllStudents = () => API.get('/students');

export const getStudentById = (id) => API.get(`/students/${id}`);

export const getStudentByEmail = (email) => API.get(`/students/email/${email}`);

// ── Registrations ────────────────────────────────────
export const registerForEvent = (data) => API.post('/registrations', data);

export const getParticipantsByEvent = (eventId) =>
  API.get(`/registrations/event/${eventId}`);

export const getEventsByStudent = (studentId) =>
  API.get(`/registrations/student/${studentId}`);

export const cancelRegistration = (id) => API.delete(`/registrations/${id}`);

export const downloadCertificate = (registrationId) =>
  API.get(`/registrations/${registrationId}/certificate`, { responseType: 'blob' });

// ── Dashboard ────────────────────────────────────────
export const getDashboardStats = () => API.get('/dashboard/stats');

export default API;
