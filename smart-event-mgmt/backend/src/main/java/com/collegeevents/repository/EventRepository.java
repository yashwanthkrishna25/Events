package com.collegeevents.repository;

import com.collegeevents.model.Event;
import com.collegeevents.model.Event.EventStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

/**
 * EventRepository - JPA handles all SQL automatically
 */
@Repository
public interface EventRepository extends JpaRepository<Event, Long> {

    // Search events by title (case-insensitive)
    List<Event> findByTitleContainingIgnoreCase(String title);

    // Filter events by status
    List<Event> findByStatus(EventStatus status);

    // Search by title OR venue
    @Query("SELECT e FROM Event e WHERE LOWER(e.title) LIKE LOWER(CONCAT('%', :query, '%')) " +
           "OR LOWER(e.venue) LIKE LOWER(CONCAT('%', :query, '%')) " +
           "OR LOWER(e.description) LIKE LOWER(CONCAT('%', :query, '%'))")
    List<Event> searchEvents(@Param("query") String query);

    // Filter by status AND search
    @Query("SELECT e FROM Event e WHERE e.status = :status AND " +
           "(LOWER(e.title) LIKE LOWER(CONCAT('%', :query, '%')) " +
           "OR LOWER(e.venue) LIKE LOWER(CONCAT('%', :query, '%')))")
    List<Event> searchEventsByStatus(@Param("query") String query, @Param("status") EventStatus status);
}
