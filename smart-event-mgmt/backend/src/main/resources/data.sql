-- Sample Data: Insert demo events
INSERT INTO events (title, description, event_date, venue, status, image_url) VALUES
('National Hackathon 2025',
 'A 24-hour coding competition to build innovative solutions for real-world problems. Open to all branches.',
 '2025-12-15 09:00:00', 'Main Auditorium, Block A', 'UPCOMING', 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800'),

('Tech Talk: AI & Machine Learning',
 'Industry experts will share insights on the latest trends in AI, deep learning, and career opportunities.',
 '2025-11-20 14:00:00', 'Seminar Hall 2', 'UPCOMING', 'https://images.unsplash.com/photo-1485988412941-77a35537dae4?auto=format&fit=crop&q=80&w=800'),

('Cultural Fest 2025 - Euphoria',
 'Annual cultural festival featuring music, dance, drama, and art competitions across all departments.',
 '2025-11-30 10:00:00', 'College Ground & Open Auditorium', 'UPCOMING', 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800'),

('Web Development Workshop',
 'Hands-on workshop covering HTML, CSS, JavaScript, React, and deployment. Beginner to intermediate level.',
 '2025-11-10 10:00:00', 'Computer Lab 3, Block B', 'CLOSED', 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800'),

('Sports Meet 2025',
 'Inter-college sports competition featuring cricket, football, basketball, badminton, and athletics.',
 '2025-12-20 08:00:00', 'College Sports Ground', 'UPCOMING', 'https://images.unsplash.com/photo-1461896836934-ffe607fa8211?auto=format&fit=crop&q=80&w=800'),

('Project Expo & Innovation Fair',
 'Showcase your final year or mini projects to industry judges. Best projects win cash prizes and internship offers.',
 '2025-12-05 09:30:00', 'Exhibition Hall, Block C', 'UPCOMING', 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800');

-- Sample Data: Insert demo students
INSERT INTO students (name, email, roll_number, department, year, password) VALUES
('Arjun Sharma',    'arjun.sharma@college.edu',   'CS2021001', 'Computer Science',        '3rd', 'ksrm'),
('Priya Patel',     'priya.patel@college.edu',    'EC2021045', 'Electronics & Comm.',     '3rd', 'ksrm'),
('Rahul Verma',     'rahul.verma@college.edu',    'ME2022012', 'Mechanical Engineering',  '2nd', 'ksrm'),
('Sneha Nair',      'sneha.nair@college.edu',     'CS2023078', 'Computer Science',        '1st', 'ksrm'),
('Karthik Reddy',   'karthik.reddy@college.edu',  'IT2020099', 'Information Technology',  '4th', 'ksrm');

-- Sample Data: Insert demo registrations
INSERT INTO registrations (student_id, event_id) VALUES
(1, 1), (1, 2), (1, 6),
(2, 1), (2, 3),
(3, 3), (3, 5),
(4, 2), (4, 4),
(5, 1), (5, 6);
