package com.collegeevents.service;

import com.collegeevents.dto.StudentDTO;
import com.collegeevents.model.Student;
import com.collegeevents.repository.RegistrationRepository;
import com.collegeevents.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

/**
 * StudentService - business logic for student operations
 */
@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private RegistrationRepository registrationRepository;

    // ---- REGISTER STUDENT PROFILE ----
    public StudentDTO.Response registerStudent(StudentDTO.Request request) {
        // Check for duplicate email
        if (studentRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Student with email " + request.getEmail() + " already exists!");
        }

        Student student = Student.builder()
                .name(request.getName())
                .email(request.getEmail())
                .rollNumber(request.getRollNumber())
                .department(request.getDepartment())
                .year(request.getYear())
                .password(request.getPassword())
                .build();

        Student saved = studentRepository.save(student);
        return toResponse(saved);
    }

    // ---- GET ALL STUDENTS (Admin) ----
    public List<StudentDTO.Response> getAllStudents() {
        return studentRepository.findAll()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    // ---- GET STUDENT BY ID ----
    public StudentDTO.Response getStudentById(Long id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found with id: " + id));
        return toResponse(student);
    }

    // ---- GET STUDENT BY EMAIL ----
    public StudentDTO.Response getStudentByEmail(String email) {
        Student student = studentRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Student not found with email: " + email));
        return toResponse(student);
    }

    // ---- LOGIN STUDENT (Verify credentials) ----
    public StudentDTO.Response loginStudent(StudentDTO.LoginRequest request) {
        Student student = studentRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password!"));

        if (!student.getPassword().equals(request.getPassword())) {
            throw new RuntimeException("Invalid email or password!");
        }

        return toResponse(student);
    }

    // ---- HELPER: Convert Student entity → StudentDTO.Response ----
    private StudentDTO.Response toResponse(Student student) {
        int eventCount = registrationRepository.findByStudent(student).size();
        return StudentDTO.Response.builder()
                .id(student.getId())
                .name(student.getName())
                .email(student.getEmail())
                .rollNumber(student.getRollNumber())
                .department(student.getDepartment())
                .year(student.getYear())
                .eventsRegistered(eventCount)
                .build();
    }
}
