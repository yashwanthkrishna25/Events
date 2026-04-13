package com.collegeevents.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "events")
public class Event {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false)
    private LocalDateTime eventDate;

    @Column(nullable = false)
    private String venue;

    @Column(length = 500)
    private String imageUrl;

    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    private EventStatus status;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @OneToMany(mappedBy = "event", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Registration> registrations;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
        if (this.status == null) {
            if (this.eventDate != null && this.eventDate.isBefore(LocalDateTime.now())) {
                this.status = EventStatus.CLOSED;
            } else {
                this.status = EventStatus.UPCOMING;
            }
        }
    }

    public enum EventStatus {
        UPCOMING, CLOSED
    }

    // Constructors
    public Event() {}

    public Event(Long id, String title, String description, LocalDateTime eventDate, String venue, EventStatus status, String imageUrl, LocalDateTime createdAt, List<Registration> registrations) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.eventDate = eventDate;
        this.venue = venue;
        this.status = status;
        this.imageUrl = imageUrl;
        this.createdAt = createdAt;
        this.registrations = registrations;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public LocalDateTime getEventDate() { return eventDate; }
    public void setEventDate(LocalDateTime eventDate) { this.eventDate = eventDate; }

    public String getVenue() { return venue; }
    public void setVenue(String venue) { this.venue = venue; }

    public EventStatus getStatus() { return status; }
    public void setStatus(EventStatus status) { this.status = status; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public List<Registration> getRegistrations() { return registrations; }
    public void setRegistrations(List<Registration> registrations) { this.registrations = registrations; }

    // Builder
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id;
        private String title;
        private String description;
        private LocalDateTime eventDate;
        private String venue;
        private EventStatus status;
        private String imageUrl;
        private LocalDateTime createdAt;
        private List<Registration> registrations;

        public Builder id(Long id) { this.id = id; return this; }
        public Builder title(String title) { this.title = title; return this; }
        public Builder description(String description) { this.description = description; return this; }
        public Builder eventDate(LocalDateTime eventDate) { this.eventDate = eventDate; return this; }
        public Builder venue(String venue) { this.venue = venue; return this; }
        public Builder status(EventStatus status) { this.status = status; return this; }
        public Builder imageUrl(String imageUrl) { this.imageUrl = imageUrl; return this; }
        public Builder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }
        public Builder registrations(List<Registration> registrations) { this.registrations = registrations; return this; }

        public Event build() {
            Event e = new Event();
            e.id = this.id;
            e.title = this.title;
            e.description = this.description;
            e.eventDate = this.eventDate;
            e.venue = this.venue;
            e.status = this.status;
            e.imageUrl = this.imageUrl;
            e.createdAt = this.createdAt;
            e.registrations = this.registrations;
            return e;
        }
    }
}
