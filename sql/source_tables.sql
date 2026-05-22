CREATE TABLE IF NOT EXISTS student_marks (
    id SERIAL PRIMARY KEY,
    student_name VARCHAR(100),
    maths INT,
    science INT,
    english INT
);

INSERT INTO student_marks (student_name, maths, science, english)
VALUES
('Ravi', 90, 88, 91),
('Priya', 78, 81, 75),
('Arun', 60, 65, 70),
('Meena', 95, 92, 97);
