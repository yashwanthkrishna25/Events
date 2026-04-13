package com.collegeevents.dto;

import com.collegeevents.model.Event.EventStatus;
import java.time.LocalDateTime;

public class EventDTO {

    public static class Request {
        private String title;
        private String description;
        private LocalDateTime eventDate;
        private String venue;
        private String imageUrl;

        public Request() {}
        public Request(String title, String description, LocalDateTime eventDate, String venue, String imageUrl) {
            this.title = title; this.description = description;
            this.eventDate = eventDate; this.venue = venue; this.imageUrl = imageUrl;
        }
        public String getTitle() { return title; }
        public void setTitle(String title) { this.title = title; }
        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }
        public LocalDateTime getEventDate() { return eventDate; }
        public void setEventDate(LocalDateTime eventDate) { this.eventDate = eventDate; }
        public String getVenue() { return venue; }
        public void setVenue(String venue) { this.venue = venue; }
        public String getImageUrl() { return imageUrl; }
        public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    }

    public static class Response {
        private Long id;
        private String title;
        private String description;
        private LocalDateTime eventDate;
        private String venue;
        private EventStatus status;
        private String imageUrl;
        private LocalDateTime createdAt;
        private int participantCount;

        public Response() {}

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
        public int getParticipantCount() { return participantCount; }
        public void setParticipantCount(int participantCount) { this.participantCount = participantCount; }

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
            private int participantCount;

            public Builder id(Long id) { this.id = id; return this; }
            public Builder title(String title) { this.title = title; return this; }
            public Builder description(String description) { this.description = description; return this; }
            public Builder eventDate(LocalDateTime eventDate) { this.eventDate = eventDate; return this; }
            public Builder venue(String venue) { this.venue = venue; return this; }
            public Builder status(EventStatus status) { this.status = status; return this; }
            public Builder imageUrl(String imageUrl) { this.imageUrl = imageUrl; return this; }
            public Builder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }
            public Builder participantCount(int participantCount) { this.participantCount = participantCount; return this; }

            public Response build() {
                Response r = new Response();
                r.id = this.id; r.title = this.title; r.description = this.description;
                r.eventDate = this.eventDate; r.venue = this.venue; r.status = this.status;
                r.imageUrl = this.imageUrl;
                r.createdAt = this.createdAt; r.participantCount = this.participantCount;
                return r;
            }
        }
    }
}
