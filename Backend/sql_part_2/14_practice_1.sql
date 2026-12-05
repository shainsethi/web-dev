USE college;

-- Q1: Show the average marks for each city, lowest average first.
SELECT city, AVG(marks) AS average
FROM student
GROUP BY city
ORDER BY average ASC;

-- Q2: Show the name and marks of the top 2 students outside Delhi.
SELECT name, marks
FROM student
WHERE city != 'Delhi'
ORDER BY marks DESC
LIMIT 2;

-- Q3: How many students got each grade? Skip grades with only one student.
SELECT grade, COUNT(*) AS students
FROM student
GROUP BY grade
HAVING COUNT(*) > 1;
