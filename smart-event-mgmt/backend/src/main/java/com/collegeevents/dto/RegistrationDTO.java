package com.collegeevents.dto;

import java.time.LocalDateTime;

public class RegistrationDTO {

    public static class Request {
        private Long studentId;
        private Long eventId;

        public Request() {}
        public Request(Long studentId, Long eventId) {
            this.studentId = studentId; this.eventId = eventId;
        }
        public Long getStudentId() { return studentId; }
        public void setStudentId(Long studentId) { this.studentId = studentId; }
        public Long getEventId() { return eventId; }
        public void setEventId(Long eventId) { this.eventId = eventId; }
    }

    public static class Response {
        private Long id;
        private Long studentId;
        private String studentName;
        private String studentEmail;
        private String rollNumber;
        private String department;
        private Long eventId;
        private String eventTitle;
        private String eventStatus;
        private LocalDateTime eventDate;
        private LocalDateTime registeredAt;

        public Response() {}

        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }
        public Long getStudentId() { return studentId; }
        public void setStudentId(Long studentId) { this.studentId = studentId; }
        public String getStudentName() { return studentName; }
        public void setStudentName(String studentName) { this.studentName = studentName; }
        public String getStudentEmail() { return studentEmail; }
        public void setStudentEmail(String studentEmail) { this.studentEmail = studentEmail; }
        public String getRollNumber() { return rollNumber; }
        public void setRollNumber(String rollNumber) { this.rollNumber = rollNumber; }
        public String getDepartment() { return department; }
        public void setDepartment(String department) { this.department = department; }
        public Long getEventId() { return eventId; }
        public void setEventId(Long eventId) { this.eventId = eventId; }
        public String getEventTitle() { return eventTitle; }
        public void setEventTitle(String eventTitle) { this.eventTitle = eventTitle; }
        public String getEventStatus() { return eventStatus; }
        public void setEventStatus(String eventStatus) { this.eventStatus = eventStatus; }
        public LocalDateTime getEventDate() { return eventDate; }
        public void setEventDate(LocalDateTime eventDate) { this.eventDate = eventDate; }
        public LocalDateTime getRegisteredAt() { return registeredAt; }
        public void setRegisteredAt(LocalDateTime registeredAt) { this.registeredAt = registeredAt; }

        public static Builder builder() { return new Builder(); }

        public static class Builder {
            private Long id;
            private Long studentId;
            private String studentName;
            private String studentEmail;
            private String rollNumber;
            private String department;
            private Long eventId;
            private String eventTitle;
            private String eventStatus;
            private LocalDateTime eventDate;
            private LocalDateTime registeredAt;

            public Builder id(Long id) { this.id = id; return this; }
            public Builder studentId(Long studentId) { this.studentId = studentId; return this; }
            public Builder studentName(String studentName) { this.studentName = studentName; return this; }
            public Builder studentEmail(String studentEmail) { this.studentEmail = studentEmail; return this; }
            public Builder rollNumber(String rollNumber) { this.rollNumber = rollNumber; return this; }
            public Builder department(String department) { this.department = department; return this; }
            public Builder eventId(Long eventId) { this.eventId = eventId; return this; }
            public Builder eventTitle(String eventTitle) { this.eventTitle = eventTitle; return this; }
            public Builder eventStatus(String eventStatus) { this.eventStatus = eventStatus; return this; }
            public Builder eventDate(LocalDateTime eventDate) { this.eventDate = eventDate; return this; }
            public Builder registeredAt(LocalDateTime registeredAt) { this.registeredAt = registeredAt; return this; }

            public Response build() {
                Response r = new Response();
                r.id = this.id; r.studentId = this.studentId; r.studentName = this.studentName;
                r.studentEmail = this.studentEmail; r.rollNumber = this.rollNumber;
                r.department = this.department; r.eventId = this.eventId;
                r.eventTitle = this.eventTitle; 
                r.eventStatus = this.eventStatus;
                r.eventDate = this.eventDate;
                r.registeredAt = this.registeredAt;
                return r;
            }
        }
    }
}
