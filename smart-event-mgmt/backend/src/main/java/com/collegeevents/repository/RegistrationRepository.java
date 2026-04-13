package com.collegeevents.repository;

import com.collegeevents.model.Registration;
import com.collegeevents.model.Student;
import com.collegeevents.model.Event;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

/**
 * RegistrationRepository - database operations for Registration
 */
@Repository
public interface RegistrationRepository extends JpaRepository<Registration, Long> {

    // Get all registrations for a specific event
    List<Registration> findByEvent(Event event);

    // Get all registrations for a specific student
    List<Registration> findByStudent(Student student);

    // Check if student already registered for an event
    boolean existsByStudentAndEvent(Student student, Event event);

    // Find specific registration
    Optional<Registration> findByStudentAndEvent(Student student, Event event);

    // Count participants for an event
    long countByEvent(Event event);
}
