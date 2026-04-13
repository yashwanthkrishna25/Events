package com.collegeevents.controller;

import com.collegeevents.dto.EventDTO;
import com.collegeevents.service.EventService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

/**
 * EventController - REST API endpoints for Event management
 *
 * Base URL: /api/events
 */
@RestController
@RequestMapping("/api/events")
@CrossOrigin(originPatterns = "*")
public class EventController {

    @Autowired
    private EventService eventService;

    // ---- GET all events (with optional search and filter) ----
    // GET /api/events
    // GET /api/events?query=hackathon
    // GET /api/events?status=UPCOMING
    // GET /api/events?query=tech&status=UPCOMING
    @GetMapping
    public ResponseEntity<List<EventDTO.Response>> getAllEvents(
            @RequestParam(required = false) String query,
            @RequestParam(required = false) String status) {
        return ResponseEntity.ok(eventService.searchEvents(query, status));
    }

    // ---- GET single event by ID ----
    // GET /api/events/{id}
    @GetMapping("/{id}")
    public ResponseEntity<EventDTO.Response> getEventById(@PathVariable Long id) {
        return ResponseEntity.ok(eventService.getEventById(id));
    }

    // ---- CREATE event (Admin) ----
    // POST /api/events
    @PostMapping
    public ResponseEntity<EventDTO.Response> createEvent(@RequestBody EventDTO.Request request) {
        return ResponseEntity.ok(eventService.createEvent(request));
    }

    // ---- UPDATE event (Admin) ----
    // PUT /api/events/{id}
    @PutMapping("/{id}")
    public ResponseEntity<EventDTO.Response> updateEvent(
            @PathVariable Long id,
            @RequestBody EventDTO.Request request) {
        return ResponseEntity.ok(eventService.updateEvent(id, request));
    }

    // ---- DELETE event (Admin) ----
    // DELETE /api/events/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteEvent(@PathVariable Long id) {
        eventService.deleteEvent(id);
        return ResponseEntity.ok("Event deleted successfully!");
    }

    // ---- CLOSE event (Admin) ----
    // PUT /api/events/{id}/close
    @PutMapping("/{id}/close")
    public ResponseEntity<EventDTO.Response> closeEvent(@PathVariable Long id) {
        return ResponseEntity.ok(eventService.closeEvent(id));
    }
}
