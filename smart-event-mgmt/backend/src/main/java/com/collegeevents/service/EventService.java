package com.collegeevents.service;

import com.collegeevents.dto.EventDTO;
import com.collegeevents.model.Event;
import com.collegeevents.model.Event.EventStatus;
import com.collegeevents.repository.EventRepository;
import com.collegeevents.repository.RegistrationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

/**
 * EventService - contains all business logic for events
 */
@Service
public class EventService {

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private RegistrationRepository registrationRepository;

    // ---- CREATE EVENT (Admin) ----
    public EventDTO.Response createEvent(EventDTO.Request request) {
        Event event = Event.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .eventDate(request.getEventDate())
                .venue(request.getVenue())
                .imageUrl(request.getImageUrl())
                .status(request.getEventDate().isAfter(LocalDateTime.now())
                        ? EventStatus.UPCOMING : EventStatus.CLOSED)
                .build();

        Event saved = eventRepository.save(event);
        return toResponse(saved);
    }

    // ---- GET ALL EVENTS ----
    public List<EventDTO.Response> getAllEvents() {
        return eventRepository.findAll()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    // ---- GET SINGLE EVENT ----
    public EventDTO.Response getEventById(Long id) {
        Event event = eventRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Event not found with id: " + id));
        return toResponse(event);
    }

    // ---- UPDATE EVENT (Admin) ----
    public EventDTO.Response updateEvent(Long id, EventDTO.Request request) {
        Event event = eventRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Event not found with id: " + id));

        event.setTitle(request.getTitle());
        event.setDescription(request.getDescription());
        event.setEventDate(request.getEventDate());
        event.setVenue(request.getVenue());
        event.setImageUrl(request.getImageUrl());
        event.setStatus(request.getEventDate().isAfter(LocalDateTime.now())
                ? EventStatus.UPCOMING : EventStatus.CLOSED);

        return toResponse(eventRepository.save(event));
    }

    // ---- DELETE EVENT (Admin) ----
    public void deleteEvent(Long id) {
        if (!eventRepository.existsById(id)) {
            throw new RuntimeException("Event not found with id: " + id);
        }
        eventRepository.deleteById(id);
    }

    // ---- SEARCH EVENTS ----
    public List<EventDTO.Response> searchEvents(String query, String status) {
        List<Event> events;

        if (query != null && !query.isEmpty() && status != null && !status.isEmpty()) {
            events = eventRepository.searchEventsByStatus(query, EventStatus.valueOf(status.toUpperCase()));
        } else if (query != null && !query.isEmpty()) {
            events = eventRepository.searchEvents(query);
        } else if (status != null && !status.isEmpty()) {
            events = eventRepository.findByStatus(EventStatus.valueOf(status.toUpperCase()));
        } else {
            events = eventRepository.findAll();
        }

        return events.stream().map(this::toResponse).collect(Collectors.toList());
    }

    // ---- CLOSE EVENT MANUALLY (Admin) ----
    public EventDTO.Response closeEvent(Long id) {
        Event event = eventRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Event not found with id: " + id));
        event.setStatus(EventStatus.CLOSED);
        return toResponse(eventRepository.save(event));
    }

    // ---- HELPER: Convert Event entity → EventDTO.Response ----
    private EventDTO.Response toResponse(Event event) {
        int count = (int) registrationRepository.countByEvent(event);
        return EventDTO.Response.builder()
                .id(event.getId())
                .title(event.getTitle())
                .description(event.getDescription())
                .eventDate(event.getEventDate())
                .venue(event.getVenue())
                .status(event.getStatus())
                .imageUrl(event.getImageUrl())
                .createdAt(event.getCreatedAt())
                .participantCount(count)
                .build();
    }
}
