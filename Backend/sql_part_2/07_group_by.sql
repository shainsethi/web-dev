USE college;

SELECT city, COUNT(*) AS students FROM student GROUP BY city;
SELECT city, AVG(marks) AS average FROM student GROUP BY city;
SELECT grade, COUNT(*) FROM student GROUP BY grade ORDER BY grade;
