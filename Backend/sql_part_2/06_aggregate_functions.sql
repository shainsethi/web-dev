USE college;

SELECT COUNT(*) FROM student;
SELECT MAX(marks), MIN(marks) FROM student;
SELECT AVG(marks) AS average FROM student;
SELECT SUM(marks) FROM student WHERE city = 'Delhi';
