USE college;

DROP TABLE IF EXISTS student;

CREATE TABLE student (
  id INT,
  name VARCHAR(50),
  age INT
);

INSERT INTO student VALUES (1, 'Riya', 19);
INSERT INTO student VALUES (2, 'Arjun', 20);

SELECT * FROM student;
