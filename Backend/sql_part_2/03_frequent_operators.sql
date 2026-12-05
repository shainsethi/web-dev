USE college;

SELECT * FROM student WHERE marks > 80 AND city = 'Delhi';
SELECT * FROM student WHERE marks > 90 OR city = 'Pune';
SELECT * FROM student WHERE marks BETWEEN 80 AND 90;
SELECT * FROM student WHERE city IN ('Delhi', 'Pune');
SELECT * FROM student WHERE city NOT IN ('Delhi', 'Pune');
SELECT * FROM student WHERE name LIKE 'M%';
SELECT * FROM student WHERE grade IS NULL;
