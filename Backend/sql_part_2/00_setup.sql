CREATE DATABASE IF NOT EXISTS college;
USE college;

DROP TABLE IF EXISTS student;

CREATE TABLE student (
  rollno INT PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  marks INT NOT NULL,
  grade CHAR(1),
  city VARCHAR(50)
);

INSERT INTO student (rollno, name, marks, grade, city) VALUES
  (101, 'Riya', 78, 'C', 'Delhi'),
  (102, 'Arjun', 93, 'A', 'Mumbai'),
  (103, 'Mira', 85, 'B', 'Mumbai'),
  (104, 'Kabir', 96, 'A', 'Delhi'),
  (105, 'Sana', 12, 'F', 'Pune'),
  (106, 'Dev', 82, 'B', 'Delhi');
