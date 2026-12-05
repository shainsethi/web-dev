USE college;

SELECT * FROM student WHERE marks + 10 > 100;
SELECT * FROM student WHERE marks >= 85;
SELECT * FROM student WHERE city != 'Delhi';
SELECT name, marks * 2 AS doubled FROM student;
