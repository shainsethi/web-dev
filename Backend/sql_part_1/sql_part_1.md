# Starting with SQL (SQL Part 1 Study Guide)

This study guide introduces databases and SQL with MySQL, matching the lessons in this directory.

Run a lesson file from the `Backend/sql_part_1/` folder:
```bash
mysql -u root -p < 07_first_database.sql
```

Or open the MySQL shell and load it with `SOURCE`:
```sql
mysql -u root -p
SOURCE 07_first_database.sql;
```

> [!NOTE]
> Run the files **in order**. Later files use the `college` database that `07_first_database.sql` creates.

---

## 📖 Chapter 1: What is a Database?
A **database** is an organized collection of data that a program can store, search, and change quickly.

*   A **DBMS** (Database Management System) is the software that manages the data, such as MySQL.
*   An array in Node disappears when the server restarts. A database keeps the data on disk.
*   Many users can read and write at the same time without breaking the data.

---

## 📖 Chapter 2: SQL vs NoSQL

| Feature | SQL (Relational) | NoSQL (Non-relational) |
|---|---|---|
| **Stores data in** | Tables of rows and columns | Documents, key-value pairs, graphs |
| **Structure** | Fixed schema | Flexible schema |
| **Relations** | Joins between tables | Usually nested data |
| **Examples** | MySQL, PostgreSQL, SQLite | MongoDB, Redis, Cassandra |

> [!TIP]
> Choose SQL when your data has clear relations and must stay consistent, such as orders and payments.

---

## 📖 Chapter 3: What is SQL?
**SQL** (Structured Query Language) is the language you use to talk to a relational database.

*   You write a **query**, and the database runs it.
*   Keywords are not case-sensitive, but writing them in CAPITALS is the convention.
*   Every statement ends with a semicolon `;`.

---

## 📖 Chapter 4: What is a Table?
A **table** holds data about one kind of thing.

| rollno | name | city |
|---|---|---|
| 101 | Riya | Delhi |
| 102 | Arjun | Mumbai |

*   A **column** is one field, such as `name`. Every value in it has the same type.
*   A **row** is one record, such as one student.

---

## 📖 Chapters 5 & 6: Installation
Install **MySQL Server** and check it works:

*   **Windows**: Download the MySQL Installer from [dev.mysql.com/downloads](https://dev.mysql.com/downloads/installer/). Choose *Server* and *Workbench*, and set a root password.
*   **Mac**: `brew install mysql`, then `brew services start mysql` and `mysql_secure_installation`.
*   **Linux**: Install `mysql-server` (or `mariadb-server`) with your package manager.

```bash
mysql --version
mysql -u root -p
```

> [!IMPORTANT]
> Remember your root password. You need it every time you connect, including from Node in Backend Part 5.

---

## 📖 Chapter 7: Our First Database
```sql
CREATE DATABASE college;
CREATE DATABASE IF NOT EXISTS college;
DROP DATABASE IF EXISTS college;
```

*   `IF NOT EXISTS` skips the error when the database is already there.
*   `DROP DATABASE` deletes the database **and every table in it**.

---

## 📖 Chapter 8: Our First Table
Pick a database with `USE`, then create a table:
```sql
USE college;

CREATE TABLE student (
  id INT,
  name VARCHAR(50),
  age INT
);

INSERT INTO student VALUES (1, 'Riya', 19);
SELECT * FROM student;
```

---

## 📖 Chapter 9: Database Queries
| Query | What it does |
|---|---|
| `SHOW DATABASES;` | List all databases |
| `USE college;` | Pick a database |
| `SHOW TABLES;` | List tables in the current database |
| `DESCRIBE student;` | Show a table's columns |
| `DROP TABLE student;` | Delete a table |

### Types of SQL Commands
| Type | Name | Commands |
|---|---|---|
| **DDL** | Data Definition | `CREATE`, `ALTER`, `DROP`, `TRUNCATE` |
| **DML** | Data Manipulation | `INSERT`, `UPDATE`, `DELETE` |
| **DQL** | Data Query | `SELECT` |
| **DCL** | Data Control | `GRANT`, `REVOKE` |
| **TCL** | Transaction Control | `COMMIT`, `ROLLBACK` |

---

## 📖 Chapter 10: CREATE Table
Every column needs a **data type**:
```sql
CREATE TABLE course (
  id INT,
  title VARCHAR(100),
  code CHAR(6),
  credits TINYINT,
  fee DECIMAL(8, 2),
  is_open BOOLEAN,
  starts_on DATE,
  created_at DATETIME
);
```

| Type | Stores | Example |
|---|---|---|
| `INT` | Whole numbers | `42` |
| `TINYINT` | Small whole numbers (-128 to 127) | `4` |
| `DECIMAL(8, 2)` | Exact money values | `15000.50` |
| `CHAR(6)` | Fixed-length text | `'CS101 '` |
| `VARCHAR(100)` | Text up to 100 characters | `'Databases'` |
| `BOOLEAN` | `TRUE` / `FALSE` (stored as 1 / 0) | `TRUE` |
| `DATE` | A date | `'2026-12-05'` |
| `DATETIME` | A date and time | `'2026-12-05 10:30:00'` |

> [!TIP]
> Use `DECIMAL` for money. `FLOAT` and `DOUBLE` round values.

---

## 📖 Chapter 11: What are Constraints?
**Constraints** are rules a column's values must follow. The database rejects any row that breaks them.
```sql
CREATE TABLE account (
  id INT NOT NULL,
  email VARCHAR(100) UNIQUE,
  city VARCHAR(50) DEFAULT 'Delhi',
  age INT CHECK (age >= 18)
);
```

| Constraint | Rule |
|---|---|
| `NOT NULL` | A value is required |
| `UNIQUE` | No two rows share a value |
| `DEFAULT` | Value used when none is given |
| `CHECK` | Value must pass a condition |

---

## 📖 Chapter 12: Key Constraints
A **primary key** identifies each row. It is `NOT NULL` and `UNIQUE`, and a table has only one:
```sql
CREATE TABLE department (
  id INT PRIMARY KEY,
  name VARCHAR(50) NOT NULL
);
```

`AUTO_INCREMENT` lets MySQL pick the next id:
```sql
id INT PRIMARY KEY AUTO_INCREMENT
```

A primary key can also span two columns:
```sql
PRIMARY KEY (student_id, course_id)
```

---

## 📖 Chapter 13: Primary & Foreign Keys
A **foreign key** points to the primary key of another table, and MySQL refuses values that point nowhere:
```sql
CREATE TABLE teacher (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL,
  dept_id INT,
  FOREIGN KEY (dept_id) REFERENCES department(id)
);
```

| Feature | Primary Key | Foreign Key |
|---|---|---|
| **Purpose** | Identify a row | Link to another table |
| **Per table** | Exactly one | Any number |
| **NULL allowed** | ❌ No | ✅ Yes |
| **Duplicates** | ❌ No | ✅ Yes |

---

## 📖 Chapter 14: INSERT into Table
```sql
INSERT INTO student (rollno, name, city) VALUES (101, 'Riya', 'Delhi');

INSERT INTO student (rollno, name, city) VALUES
  (102, 'Arjun', 'Mumbai'),
  (103, 'Mira', 'Pune');
```

> [!TIP]
> Always list the column names. The insert keeps working if someone adds a column later.

---

## 📖 Chapter 15: SELECT Command
```sql
SELECT * FROM student;
SELECT name, city FROM student;
SELECT DISTINCT city FROM student;
```

*   `*` returns every column.
*   `DISTINCT` removes duplicate rows from the result.
