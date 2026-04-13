# 🎓 Smart College Event Management System

A production-ready, hackathon-ready full-stack web application for managing college events, student registrations, and PDF certificate generation.

---

## 🚀 Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Backend    | Java 17 + Spring Boot 3.2         |
| Frontend   | React 18 + Axios + react-hot-toast|
| Database   | MySQL 8.x                         |
| PDF        | iTextPDF 5                        |
| Styling    | Custom CSS (no framework needed)  |

---

## 📁 Project Structure

```
smart-event-mgmt/
├── backend/
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/collegeevents/
│       │   ├── SmartEventMgmtApplication.java
│       │   ├── config/CorsConfig.java
│       │   ├── controller/
│       │   │   ├── EventController.java
│       │   │   ├── StudentController.java
│       │   │   ├── RegistrationController.java
│       │   │   └── DashboardController.java
│       │   ├── service/
│       │   │   ├── EventService.java
│       │   │   ├── StudentService.java
│       │   │   └── RegistrationService.java
│       │   ├── repository/
│       │   │   ├── EventRepository.java
│       │   │   ├── StudentRepository.java
│       │   │   └── RegistrationRepository.java
│       │   ├── model/
│       │   │   ├── Event.java
│       │   │   ├── Student.java
│       │   │   └── Registration.java
│       │   └── dto/
│       │       ├── EventDTO.java
│       │       ├── StudentDTO.java
│       │       └── RegistrationDTO.java
│       └── resources/
│           └── application.properties
├── frontend/
│   ├── package.json
│   ├── public/index.html
│   └── src/
│       ├── App.js
│       ├── index.js
│       ├── index.css
│       ├── context/AuthContext.js
│       ├── services/api.js
│       ├── components/
│       │   ├── Navbar.js / Navbar.css
│       │   └── EventCard.js / EventCard.css
│       └── pages/
│           ├── HomePage.js / HomePage.css
│           ├── LoginPage.js / LoginPage.css
│           ├── AdminLoginPage.js
│           ├── MyEventsPage.js / MyEventsPage.css
│           └── AdminPage.js / AdminPage.css
└── database/
    └── schema.sql
```

---

## ⚙️ How to Run (Step by Step)

### Step 1 — Set Up MySQL Database

```sql
-- Open MySQL Workbench or terminal
mysql -u root -p

-- Run the schema file
source /path/to/smart-event-mgmt/database/schema.sql
```

Or paste the contents of `database/schema.sql` directly into MySQL Workbench.

> ✅ This creates the `college_events_db` database with sample events and students.

---

### Step 2 — Configure Database Password

Open `backend/src/main/resources/application.properties` and update:

```properties
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

---

### Step 3 — Run the Backend (Spring Boot)

**Prerequisites:** Java 17+, Maven 3.6+

```bash
cd smart-event-mgmt/backend
mvn clean install
mvn spring-boot:run
```

> ✅ Backend runs at: **http://localhost:8080**
> You should see: `✅ Smart College Event Management System is running`

---

### Step 4 — Run the Frontend (React)

**Prerequisites:** Node.js 16+, npm

```bash
cd smart-event-mgmt/frontend
npm install
npm start
```

> ✅ Frontend runs at: **http://localhost:3000**

---

### Step 5 — Open the App

- **Student View:** http://localhost:3000
- **Admin Login:** Click "Admin" button → use `admin` / `admin123`
- **Student Login:** Click "Student Login" → enter any seeded email (e.g. `arjun.sharma@college.edu`)

---

## 🔑 Demo Credentials

| Role    | Username / Email              | Password  |
|---------|-------------------------------|-----------|
| Admin   | `admin`                       | `admin123`|
| Student | `arjun.sharma@college.edu`    | (email only) |
| Student | `priya.patel@college.edu`     | (email only) |
| Student | `karthik.reddy@college.edu`   | (email only) |

---

## 📡 API Reference

### Events

| Method | Endpoint                   | Description              | Auth  |
|--------|----------------------------|--------------------------|-------|
| GET    | `/api/events`              | Get all events           | None  |
| GET    | `/api/events?query=hack`   | Search events            | None  |
| GET    | `/api/events?status=UPCOMING` | Filter by status      | None  |
| GET    | `/api/events/{id}`         | Get event by ID          | None  |
| POST   | `/api/events`              | Create new event         | Admin |
| PUT    | `/api/events/{id}`         | Update event             | Admin |
| DELETE | `/api/events/{id}`         | Delete event             | Admin |
| PUT    | `/api/events/{id}/close`   | Close event              | Admin |

**POST /api/events — Request Body:**
```json
{
  "title": "Hackathon 2025",
  "description": "24-hour coding competition",
  "eventDate": "2025-12-15T09:00:00",
  "venue": "Main Auditorium"
}
```

---

### Students

| Method | Endpoint                         | Description           |
|--------|----------------------------------|-----------------------|
| POST   | `/api/students/register`         | Register new student  |
| GET    | `/api/students`                  | Get all students      |
| GET    | `/api/students/{id}`             | Get student by ID     |
| GET    | `/api/students/email/{email}`    | Get student by email  |

**POST /api/students/register — Request Body:**
```json
{
  "name": "Arjun Sharma",
  "email": "arjun@college.edu",
  "rollNumber": "CS2021001",
  "department": "Computer Science",
  "year": "3rd"
}
```

---

### Registrations

| Method | Endpoint                               | Description                   |
|--------|----------------------------------------|-------------------------------|
| POST   | `/api/registrations`                   | Register student for event    |
| GET    | `/api/registrations/event/{eventId}`   | Get participants of an event  |
| GET    | `/api/registrations/student/{stuId}`   | Get student's registrations   |
| DELETE | `/api/registrations/{id}`              | Cancel a registration         |
| GET    | `/api/registrations/{id}/certificate`  | Download PDF certificate      |

**POST /api/registrations — Request Body:**
```json
{
  "studentId": 1,
  "eventId": 3
}
```

---

### Dashboard

| Method | Endpoint               | Description         |
|--------|------------------------|---------------------|
| GET    | `/api/dashboard/stats` | Get admin stats     |

**Response:**
```json
{
  "totalEvents": 6,
  "upcomingEvents": 5,
  "closedEvents": 1,
  "totalStudents": 5,
  "totalRegistrations": 11
}
```

---

## 🏆 Features

### 👨‍💼 Admin Features
- ✅ Create / Edit / Delete events
- ✅ View participant list per event
- ✅ Close event registration manually
- ✅ Dashboard with live stats
- ✅ Send notification simulation (toast)
- ✅ View all registered students

### 👨‍🎓 Student Features
- ✅ View all events with search & filter
- ✅ Register for upcoming events
- ✅ View personal registrations
- ✅ Cancel registration
- ✅ Download PDF participation certificate

### ⚙️ System Features
- ✅ Event status: UPCOMING / CLOSED
- ✅ Duplicate registration prevention
- ✅ Auto status based on event date
- ✅ Search by title, venue, description
- ✅ Filter by status
- ✅ Responsive UI (mobile-friendly)
- ✅ CORS configured for local dev

---

## 🗄️ Database Schema

```
students          events             registrations
─────────────     ──────────────     ──────────────────
id (PK)           id (PK)            id (PK)
name              title              student_id (FK)
email (UNIQUE)    description        event_id (FK)
roll_number       event_date         registered_at
department        venue              UNIQUE(student_id, event_id)
year              status
                  created_at
```

---

## 🛠️ Troubleshooting

| Problem | Fix |
|---------|-----|
| `Access denied for user 'root'` | Update password in `application.properties` |
| `Unknown database` | Run `schema.sql` first in MySQL |
| `CORS error` in browser | Make sure backend is running on port 8080 |
| `npm start` fails | Run `npm install` first |
| Port 8080 busy | Change `server.port` in `application.properties` |
| Certificate download fails | Check iTextPDF dependency in pom.xml |

---

## 📝 Notes for Hackathon Demo

1. Start MySQL → Run schema.sql → Start backend → Start frontend
2. Show **Admin Panel** first: create an event live
3. Open incognito window → Login as student → Register for event
4. Download certificate to wow the judges 🏅
5. Show search/filter working in real time

---

*Built with ❤️ for Smart College Event Management Hackathon*
