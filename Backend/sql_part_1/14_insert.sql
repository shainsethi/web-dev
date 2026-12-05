USE college;

DROP TABLE IF EXISTS student;

CREATE TABLE student (
  rollno INT PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  city VARCHAR(50)
);

INSERT INTO student (rollno, name, city) VALUES (101, 'Riya', 'Delhi');

INSERT INTO student (rollno, name, city) VALUES
  (102, 'Arjun', 'Mumbai'),
  (103, 'Mira', 'Pune');

INSERT INTO student (rollno, name) VALUES (104, 'Kabir');

SELECT * FROM student;
