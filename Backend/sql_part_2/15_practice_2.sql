USE college;

DROP TABLE IF EXISTS employee;

-- Q1: Create an employee table and add 4 employees.
CREATE TABLE employee (
  id INT PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  salary INT NOT NULL
);

INSERT INTO employee (id, name, salary) VALUES
  (1, 'Asha', 62000),
  (2, 'Rohan', 48000),
  (3, 'Neha', 75000),
  (4, 'Vikram', 51000);

-- Q2: Show employees who earn more than 55000.
SELECT * FROM employee WHERE salary > 55000;

-- Q3: Rename the salary column to ctc.
ALTER TABLE employee CHANGE COLUMN salary ctc INT NOT NULL;

-- Q4: Give everyone a 10% raise.
UPDATE employee SET ctc = ctc * 1.1;

-- Q5: Add a city column that defaults to 'Bengaluru'.
ALTER TABLE employee ADD COLUMN city VARCHAR(50) DEFAULT 'Bengaluru';

-- Q6: Remove the ctc column.
ALTER TABLE employee DROP COLUMN ctc;

SELECT * FROM employee;
