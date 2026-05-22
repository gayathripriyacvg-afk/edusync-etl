-- EduSync Real-time ETL Database Schema

CREATE TABLE IF NOT EXISTS students (
    student_id SERIAL PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    enrollment_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS courses (
    course_id SERIAL PRIMARY KEY,
    course_code VARCHAR(20) UNIQUE NOT NULL,
    course_name VARCHAR(200) NOT NULL,
    department VARCHAR(100),
    credits INT NOT NULL
);

CREATE TABLE IF NOT EXISTS enrollments (
    enrollment_id SERIAL PRIMARY KEY,
    student_id INT REFERENCES students(student_id),
    course_id INT REFERENCES courses(course_id),
    semester VARCHAR(20) NOT NULL,
    grade VARCHAR(2),
    enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS etl_sync_logs (
    log_id SERIAL PRIMARY KEY,
    sync_job_name VARCHAR(100) NOT NULL,
    status VARCHAR(50) NOT NULL,
    records_synced INT DEFAULT 0,
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP
);

-- Insert Initial Sample Data
INSERT INTO students (first_name, last_name, email, enrollment_date) VALUES 
('Alice', 'Smith', 'alice.smith@edusync.edu', '2023-09-01'),
('Bob', 'Johnson', 'bob.johnson@edusync.edu', '2023-09-01'),
('Charlie', 'Brown', 'charlie.brown@edusync.edu', '2024-01-15');

INSERT INTO courses (course_code, course_name, department, credits) VALUES 
('CS101', 'Introduction to Computer Science', 'Computer Science', 3),
('MATH201', 'Calculus I', 'Mathematics', 4),
('ENG105', 'College Writing', 'English', 3);

INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES 
(1, 1, 'Fall 2023', 'A'),
(1, 2, 'Fall 2023', 'B'),
(2, 1, 'Fall 2023', 'A'),
(3, 3, 'Spring 2024', NULL);

INSERT INTO etl_sync_logs (sync_job_name, status, records_synced, completed_at) VALUES 
('Initial Data Seeding', 'SUCCESS', 10, CURRENT_TIMESTAMP);
