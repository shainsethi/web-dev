USE college;

SELECT city, COUNT(*) AS students
FROM student
GROUP BY city
HAVING COUNT(*) > 1;

SELECT city, MAX(marks) AS top
FROM student
GROUP BY city
HAVING MAX(marks) > 90;
