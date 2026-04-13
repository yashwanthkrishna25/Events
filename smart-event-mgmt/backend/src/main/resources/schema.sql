-- H2-compatible schema (no inline comments inside column definitions)

CREATE TABLE IF NOT EXISTS students (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    name         VARCHAR(100)  NOT NULL,
    email        VARCHAR(150)  NOT NULL UNIQUE,
    roll_number  VARCHAR(30)   NOT NULL,
    department   VARCHAR(80)   NOT NULL,
    year         VARCHAR(10)   NOT NULL,
    password     VARCHAR(255)  NOT NULL
);

CREATE TABLE IF NOT EXISTS events (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    title        VARCHAR(200)  NOT NULL,
    description  CLOB,
    event_date   TIMESTAMP     NOT NULL,
    venue        VARCHAR(200)  NOT NULL,
    status       VARCHAR(10)   NOT NULL DEFAULT 'UPCOMING',
    image_url    VARCHAR(500),
    created_at   TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS registrations (
    id            BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id    BIGINT   NOT NULL,
    event_id      BIGINT   NOT NULL,
    registered_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_reg_student FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    CONSTRAINT fk_reg_event   FOREIGN KEY (event_id)   REFERENCES events(id)   ON DELETE CASCADE,
    CONSTRAINT uq_student_event UNIQUE (student_id, event_id)
);
