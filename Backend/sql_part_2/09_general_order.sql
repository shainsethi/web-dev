USE college;

SELECT city, AVG(marks) AS average
FROM student
WHERE grade != 'F'
GROUP BY city
HAVING AVG(marks) > 80
ORDER BY average DESC
LIMIT 2;
