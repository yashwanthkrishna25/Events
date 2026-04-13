package com.collegeevents.repository;

import com.collegeevents.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

/**
 * StudentRepository - database operations for Student
 */
@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    // Find student by email (used for login/lookup)
    Optional<Student> findByEmail(String email);

    // Check if email already registered
    boolean existsByEmail(String email);

    // Find by roll number
    Optional<Student> findByRollNumber(String rollNumber);
}
