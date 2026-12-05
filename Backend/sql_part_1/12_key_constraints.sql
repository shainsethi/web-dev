USE college;

DROP TABLE IF EXISTS enrollment;
DROP TABLE IF EXISTS teacher;
DROP TABLE IF EXISTS department;

CREATE TABLE department (
  id INT PRIMARY KEY,
  name VARCHAR(50) NOT NULL
);

CREATE TABLE teacher (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL,
  dept_id INT,
  FOREIGN KEY (dept_id) REFERENCES department(id)
);

CREATE TABLE enrollment (
  student_id INT,
  course_id INT,
  PRIMARY KEY (student_id, course_id)
);

INSERT INTO department VALUES (101, 'Computer Science'), (102, 'Physics');
INSERT INTO teacher (name, dept_id) VALUES ('Mira', 101), ('Kabir', 102);

SELECT * FROM teacher;

-- Fails: department 999 does not exist.
-- INSERT INTO teacher (name, dept_id) VALUES ('Dev', 999);
