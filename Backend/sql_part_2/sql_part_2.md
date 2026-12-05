# SQL Part 2 Study Guide

This study guide covers filtering, sorting, grouping, and changing data in MySQL, matching the lessons in this directory.

Every lesson uses the same `student` table. Create it first from the `Backend/sql_part_2/` folder:
```bash
mysql -u root -p < 00_setup.sql
```

Then run any lesson:
```bash
mysql -u root -p --table < 01_where.sql
```

> [!NOTE]
> Lessons 10 to 13 change or empty the table. Run `00_setup.sql` again to get the original rows back.

The starting data:

| rollno | name | marks | grade | city |
|---|---|---|---|---|
| 101 | Riya | 78 | C | Delhi |
| 102 | Arjun | 93 | A | Mumbai |
| 103 | Mira | 85 | B | Mumbai |
| 104 | Kabir | 96 | A | Delhi |
| 105 | Sana | 12 | F | Pune |
| 106 | Dev | 82 | B | Delhi |

---

## 📖 Chapter 1: Where Clause
`WHERE` keeps only the rows that match a condition:
```sql
SELECT * FROM student WHERE marks > 80;
SELECT * FROM student WHERE city = 'Mumbai';
```

> [!TIP]
> SQL uses a single `=` to compare, and single quotes for text.

---

## 📖 Chapter 2: Operators in Where

| Type | Operators |
|---|---|
| **Arithmetic** | `+`, `-`, `*`, `/`, `%` |
| **Comparison** | `=`, `!=`, `>`, `>=`, `<`, `<=` |
| **Logical** | `AND`, `OR`, `NOT`, `IN`, `BETWEEN`, `LIKE` |

```sql
SELECT * FROM student WHERE marks + 10 > 100;
SELECT name, marks * 2 AS doubled FROM student;
```

`AS` gives a column in the result a new name, called an **alias**.

---

## 📖 Chapter 3: Frequently Used Operators
```sql
SELECT * FROM student WHERE marks > 80 AND city = 'Delhi';
SELECT * FROM student WHERE marks > 90 OR city = 'Pune';
SELECT * FROM student WHERE marks BETWEEN 80 AND 90;
SELECT * FROM student WHERE city IN ('Delhi', 'Pune');
SELECT * FROM student WHERE city NOT IN ('Delhi', 'Pune');
SELECT * FROM student WHERE name LIKE 'M%';
SELECT * FROM student WHERE grade IS NULL;
```

*   `BETWEEN` includes both ends.
*   In `LIKE`, `%` matches any number of characters and `_` matches exactly one.
*   Use `IS NULL`, never `= NULL`. Nothing is equal to `NULL`.

---

## 📖 Chapter 4: Limit Clause
```sql
SELECT * FROM student LIMIT 3;
```

---

## 📖 Chapter 5: Order By Clause
```sql
SELECT * FROM student ORDER BY marks DESC;
SELECT * FROM student ORDER BY city ASC, marks DESC;
SELECT * FROM student ORDER BY marks DESC LIMIT 3;
```

*   `ASC` (smallest first) is the default.
*   Without `ORDER BY`, the row order is **not guaranteed**. Always sort before `LIMIT` when you want the "top" rows.

---

## 📖 Chapter 6: Aggregate Functions
An **aggregate function** turns many rows into one value:

| Function | Returns |
|---|---|
| `COUNT(*)` | Number of rows |
| `MAX(col)` | Largest value |
| `MIN(col)` | Smallest value |
| `SUM(col)` | Total |
| `AVG(col)` | Average |

```sql
SELECT COUNT(*) FROM student;
SELECT AVG(marks) AS average FROM student;
```

---

## 📖 Chapter 7: Group By Clause
`GROUP BY` splits rows into groups, then runs the aggregate once per group:
```sql
SELECT city, COUNT(*) AS students FROM student GROUP BY city;
```

| city | students |
|---|---|
| Delhi | 3 |
| Mumbai | 2 |
| Pune | 1 |

> [!IMPORTANT]
> Every selected column must be in `GROUP BY` or inside an aggregate function.

---

## 📖 Chapter 8: Having Clause
`HAVING` filters **groups**, the way `WHERE` filters **rows**:
```sql
SELECT city, COUNT(*) AS students
FROM student
GROUP BY city
HAVING COUNT(*) > 1;
```

| Feature | `WHERE` | `HAVING` |
|---|---|---|
| **Filters** | Rows | Groups |
| **Runs** | Before grouping | After grouping |
| **Aggregates allowed** | ❌ No | ✅ Yes |

---

## 📖 Chapter 9: General Order
Clauses must be written in this order:
```sql
SELECT city, AVG(marks) AS average
FROM student
WHERE grade != 'F'
GROUP BY city
HAVING AVG(marks) > 80
ORDER BY average DESC
LIMIT 2;
```

```text
SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT
```

---

## 📖 Chapter 10: UPDATE Table
```sql
UPDATE student SET grade = 'O' WHERE grade = 'A';
UPDATE student SET marks = 88 WHERE rollno = 101;
```

> [!WARNING]
> An `UPDATE` without `WHERE` changes **every row**. MySQL Workbench blocks this with *safe update mode*. Turn it off only for one session with `SET SQL_SAFE_UPDATES = 0;`.

---

## 📖 Chapter 11: DELETE Table
```sql
DELETE FROM student WHERE marks < 33;
```

> [!WARNING]
> `DELETE FROM student;` with no `WHERE` removes every row. Run the same condition as a `SELECT` first to see what you will delete.

---

## 📖 Chapter 12: ALTER Table
`ALTER` changes a table's structure, not its rows:
```sql
ALTER TABLE student ADD COLUMN age INT NOT NULL DEFAULT 19;
ALTER TABLE student MODIFY COLUMN age VARCHAR(3);
ALTER TABLE student CHANGE COLUMN age stu_age INT;
ALTER TABLE student DROP COLUMN stu_age;
ALTER TABLE student RENAME TO learner;
```

| Command | Changes |
|---|---|
| `ADD COLUMN` | Adds a column |
| `MODIFY COLUMN` | Changes the type |
| `CHANGE COLUMN` | Renames and changes the type |
| `DROP COLUMN` | Removes a column and its data |
| `RENAME TO` | Renames the table |

---

## 📖 Chapter 13: TRUNCATE Table
```sql
TRUNCATE TABLE student;
```

| Command | Removes | Table remains |
|---|---|---|
| `DELETE` | Chosen rows | ✅ Yes |
| `TRUNCATE` | All rows, fast | ✅ Yes |
| `DROP` | Rows and the table | ❌ No |

---

## 📖 Chapters 14 & 15: Practice Questions
Try each question yourself before you open the answer file.

**Practice 1** ([14_practice_1.sql](14_practice_1.sql)). Run `00_setup.sql` first.
1. Show the average marks for each city, lowest average first.
2. Show the name and marks of the top 2 students outside Delhi.
3. How many students got each grade? Skip grades with only one student.

**Practice 2** ([15_practice_2.sql](15_practice_2.sql))
1. Create an `employee` table with `id`, `name`, and `salary`, and add 4 employees.
2. Show employees who earn more than 55000.
3. Rename the `salary` column to `ctc`.
4. Give everyone a 10% raise.
5. Add a `city` column that defaults to `'Bengaluru'`.
6. Remove the `ctc` column.
