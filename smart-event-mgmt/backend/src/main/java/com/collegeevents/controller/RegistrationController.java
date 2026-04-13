package com.collegeevents.controller;

import com.collegeevents.dto.RegistrationDTO;
import com.collegeevents.service.RegistrationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

/**
 * RegistrationController - REST API for registrations + PDF certificate
 *
 * Base URL: /api/registrations
 */
@RestController
@RequestMapping("/api/registrations")
@CrossOrigin(originPatterns = "*")
public class RegistrationController {

    @Autowired
    private RegistrationService registrationService;

    // ---- REGISTER student for event ----
    // POST /api/registrations
    @PostMapping
    public ResponseEntity<RegistrationDTO.Response> register(@RequestBody RegistrationDTO.Request request) {
        return ResponseEntity.ok(registrationService.registerForEvent(request));
    }

    // ---- GET all participants for an event (Admin) ----
    // GET /api/registrations/event/{eventId}
    @GetMapping("/event/{eventId}")
    public ResponseEntity<List<RegistrationDTO.Response>> getParticipantsByEvent(@PathVariable Long eventId) {
        return ResponseEntity.ok(registrationService.getParticipantsByEvent(eventId));
    }

    // ---- GET all events a student is registered for ----
    // GET /api/registrations/student/{studentId}
    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<RegistrationDTO.Response>> getEventsByStudent(@PathVariable Long studentId) {
        return ResponseEntity.ok(registrationService.getEventsByStudent(studentId));
    }

    // ---- CANCEL registration ----
    // DELETE /api/registrations/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<String> cancelRegistration(@PathVariable Long id) {
        registrationService.cancelRegistration(id);
        return ResponseEntity.ok("Registration cancelled successfully!");
    }

    // ---- GENERATE PDF CERTIFICATE ----
    // GET /api/registrations/{id}/certificate
    @GetMapping("/{id}/certificate")
    public ResponseEntity<byte[]> downloadCertificate(@PathVariable Long id) {
        try {
            byte[] pdfBytes = registrationService.generateCertificate(id);

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_PDF);
            headers.setContentDispositionFormData("attachment", "certificate_" + id + ".pdf");
            headers.setContentLength(pdfBytes.length);

            return ResponseEntity.ok().headers(headers).body(pdfBytes);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}
