USE college;

UPDATE student SET grade = 'O' WHERE grade = 'A';
UPDATE student SET marks = 88 WHERE rollno = 101;
UPDATE student SET marks = marks + 1;

SELECT * FROM student;
