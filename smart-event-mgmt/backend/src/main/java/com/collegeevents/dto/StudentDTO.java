package com.collegeevents.dto;

public class StudentDTO {

    public static class Request {
        private String name;
        private String email;
        private String rollNumber;
        private String department;
        private String year;
        private String password;

        public Request() {}
        public Request(String name, String email, String rollNumber, String department, String year, String password) {
            this.name = name; this.email = email; this.rollNumber = rollNumber;
            this.department = department; this.year = year; this.password = password;
        }
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getRollNumber() { return rollNumber; }
        public void setRollNumber(String rollNumber) { this.rollNumber = rollNumber; }
        public String getDepartment() { return department; }
        public void setDepartment(String department) { this.department = department; }
        public String getYear() { return year; }
        public void setYear(String year) { this.year = year; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
    }

    public static class LoginRequest {
        private String email;
        private String password;

        public LoginRequest() {}
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
    }

    public static class Response {
        private Long id;
        private String name;
        private String email;
        private String rollNumber;
        private String department;
        private String year;
        private int eventsRegistered;

        public Response() {}

        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getRollNumber() { return rollNumber; }
        public void setRollNumber(String rollNumber) { this.rollNumber = rollNumber; }
        public String getDepartment() { return department; }
        public void setDepartment(String department) { this.department = department; }
        public String getYear() { return year; }
        public void setYear(String year) { this.year = year; }
        public int getEventsRegistered() { return eventsRegistered; }
        public void setEventsRegistered(int eventsRegistered) { this.eventsRegistered = eventsRegistered; }

        public static Builder builder() { return new Builder(); }

        public static class Builder {
            private Long id;
            private String name;
            private String email;
            private String rollNumber;
            private String department;
            private String year;
            private int eventsRegistered;

            public Builder id(Long id) { this.id = id; return this; }
            public Builder name(String name) { this.name = name; return this; }
            public Builder email(String email) { this.email = email; return this; }
            public Builder rollNumber(String rollNumber) { this.rollNumber = rollNumber; return this; }
            public Builder department(String department) { this.department = department; return this; }
            public Builder year(String year) { this.year = year; return this; }
            public Builder eventsRegistered(int eventsRegistered) { this.eventsRegistered = eventsRegistered; return this; }

            public Response build() {
                Response r = new Response();
                r.id = this.id; r.name = this.name; r.email = this.email;
                r.rollNumber = this.rollNumber; r.department = this.department;
                r.year = this.year; r.eventsRegistered = this.eventsRegistered;
                return r;
            }
        }
    }
}
