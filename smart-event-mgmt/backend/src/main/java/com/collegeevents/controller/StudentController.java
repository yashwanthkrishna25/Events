package com.collegeevents.controller;

import com.collegeevents.dto.StudentDTO;
import com.collegeevents.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

/**
 * StudentController - REST API endpoints for Student management
 *
 * Base URL: /api/students
 */
@RestController
@RequestMapping("/api/students")
@CrossOrigin(originPatterns = "*")
public class StudentController {

    @Autowired
    private StudentService studentService;

    // ---- REGISTER a new student profile ----
    // POST /api/students/register
    @PostMapping("/register")
    public ResponseEntity<StudentDTO.Response> registerStudent(@RequestBody StudentDTO.Request request) {
        return ResponseEntity.ok(studentService.registerStudent(request));
    }

    // ---- GET all students (Admin) ----
    // GET /api/students
    @GetMapping
    public ResponseEntity<List<StudentDTO.Response>> getAllStudents() {
        return ResponseEntity.ok(studentService.getAllStudents());
    }

    // ---- GET student by ID ----
    // GET /api/students/{id}
    @GetMapping("/{id}")
    public ResponseEntity<StudentDTO.Response> getStudentById(@PathVariable Long id) {
        return ResponseEntity.ok(studentService.getStudentById(id));
    }

    // ---- GET student by email (for login lookup) ----
    // GET /api/students/email/{email}
    @GetMapping("/email/{email}")
    public ResponseEntity<StudentDTO.Response> getStudentByEmail(@PathVariable String email) {
        return ResponseEntity.ok(studentService.getStudentByEmail(email));
    }

    // ---- LOGIN student profile ----
    // POST /api/students/login
    @PostMapping("/login")
    public ResponseEntity<StudentDTO.Response> loginStudent(@RequestBody StudentDTO.LoginRequest request) {
        return ResponseEntity.ok(studentService.loginStudent(request));
    }
}
