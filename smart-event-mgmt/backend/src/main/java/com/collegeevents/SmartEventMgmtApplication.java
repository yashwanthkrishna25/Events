package com.collegeevents;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Main entry point for Smart College Event Management System
 */
@SpringBootApplication
public class SmartEventMgmtApplication {

    public static void main(String[] args) {
        SpringApplication.run(SmartEventMgmtApplication.class, args);
        System.out.println("✅ Smart College Event Management System is running on http://localhost:8080");
    }
}
