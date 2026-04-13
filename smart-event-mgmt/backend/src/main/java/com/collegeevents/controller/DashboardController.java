package com.collegeevents.controller;

import com.collegeevents.repository.EventRepository;
import com.collegeevents.repository.RegistrationRepository;
import com.collegeevents.repository.StudentRepository;
import com.collegeevents.model.Event.EventStatus;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

/**
 * DashboardController - provides summary stats for admin dashboard
 *
 * Base URL: /api/dashboard
 */
@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(originPatterns = "*")
public class DashboardController {

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private RegistrationRepository registrationRepository;

    // ---- GET dashboard stats ----
    // GET /api/dashboard/stats
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();

        long totalEvents = eventRepository.count();
        long upcomingEvents = eventRepository.findByStatus(EventStatus.UPCOMING).size();
        long closedEvents = eventRepository.findByStatus(EventStatus.CLOSED).size();
        long totalStudents = studentRepository.count();
        long totalRegistrations = registrationRepository.count();

        stats.put("totalEvents", totalEvents);
        stats.put("upcomingEvents", upcomingEvents);
        stats.put("closedEvents", closedEvents);
        stats.put("totalStudents", totalStudents);
        stats.put("totalRegistrations", totalRegistrations);

        return ResponseEntity.ok(stats);
    }
}
