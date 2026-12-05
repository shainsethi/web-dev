# Backend Fundamentals (Part 5 Study Guide)

This study guide connects Express to MySQL by building a small users app, matching the lessons in this directory.

Run these steps once from the `Backend/part_5/` folder:
```bash
npm install
cp .env.example .env
mysql -u root -p < schema.sql
```

Put your MySQL password in `.env`. Node reads that file with the `--env-file` flag, so no extra package is needed:
```bash
node --env-file=.env 06_insert_in_bulk.js
npm run dev
```

Then open `http://localhost:3000`.

> [!IMPORTANT]
> `.env` holds your password. The `.gitignore` in this folder keeps it out of Git. Commit `.env.example` instead.

---

## 📖 Chapter 1: Using Faker
**Faker** generates realistic fake data, so you can fill a database without typing rows by hand:
```bash
npm install @faker-js/faker
```

```javascript
const { faker } = require("@faker-js/faker");

const getRandomUser = () => [
  faker.string.uuid(),
  faker.internet.username(),
  faker.internet.email(),
  faker.internet.password(),
];
```

The function returns an **array** because that is the shape the SQL placeholders in Chapter 5 expect.

---

## 📖 Chapter 2: MySQL Package
**mysql2** lets Node send SQL to MySQL. Its `/promise` version works with `async` and `await`:
```bash
npm install mysql2
```

```javascript
const mysql = require("mysql2/promise");

const connection = await mysql.createConnection({
  host: "localhost",
  user: "root",
  password: process.env.DB_PASSWORD,
  database: "node_sql_app",
});

const [rows] = await connection.query("SHOW TABLES");
await connection.end();
```

`query()` returns `[rows, fields]`. Destructure the first item to get the rows.

From Chapter 5 on, [db.js](db.js) shares one **pool** instead. A pool keeps a few connections open and reuses them across requests:
```javascript
const pool = mysql.createPool({ host, user, password, database });
module.exports = pool;
```

---

## 📖 Chapter 3: Using SQL from CLI
Write your schema in a `.sql` file and run it, rather than typing it each time:
```bash
mysql -u root -p < schema.sql
```

Or from inside the MySQL shell:
```sql
SOURCE schema.sql;
```

---

## 📖 Chapter 4: CREATE Table user
```sql
CREATE TABLE user (
  id CHAR(36) PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(50) NOT NULL
);
```

A UUID is always 36 characters, so `CHAR(36)` fits it exactly.

---

## 📖 Chapter 5: INSERT INTO user
Use `?` **placeholders** and pass the values separately:
```javascript
const sql = "INSERT INTO user (id, username, email, password) VALUES (?, ?, ?, ?)";
await pool.query(sql, [id, username, email, password]);
```

> [!WARNING]
> Never build SQL by joining strings, such as `` `... WHERE id = '${id}'` ``. A user could type SQL into the input and run it on your database. This attack is called **SQL injection**. Placeholders make mysql2 escape every value.

---

## 📖 Chapter 6: Insert in Bulk
A single `?` followed by an **array of arrays** inserts many rows in one query:
```javascript
const users = Array.from({ length: 100 }, getRandomUser);
await pool.query("INSERT INTO user (id, username, email, password) VALUES ?", [users]);
```

---

## 📖 Chapter 7: Routing
The routes for this app:

| Route | Method | Path | Purpose |
|---|---|---|---|
| **Home** | `GET` | `/` | Show how many users exist |
| **Show** | `GET` | `/users` | List all users |
| **Edit** | `GET` | `/users/:id/edit` | Show the edit form |
| **Update** | `PATCH` | `/users/:id` | Change a username |

---

## 📖 Chapter 8: Home Route
Route handlers can be `async`. Express 5 sends any rejected promise to its error handler, so a database error returns a 500 page instead of crashing the server:
```javascript
app.get("/", async (req, res) => {
  const [rows] = await pool.query("SELECT COUNT(*) AS count FROM user");
  res.send(`There are ${rows[0].count} users`);
});
```

---

## 📖 Chapter 9: Add Template
Send the count to an EJS view instead of plain text:
```javascript
res.render("home", { count: rows[0].count });
```

---

## 📖 Chapter 10: Show Route
```javascript
app.get("/users", async (req, res) => {
  const [users] = await pool.query("SELECT id, username, email FROM user ORDER BY username");
  res.render("users", { users });
});
```

> [!TIP]
> Select only the columns the page shows. The password never leaves the database here.

---

## 📖 Chapter 11: Edit Route
```javascript
app.get("/users/:id/edit", async (req, res) => {
  const [rows] = await pool.query("SELECT id, username FROM user WHERE id = ?", [req.params.id]);

  if (rows.length === 0) {
    res.status(404).render("not_found");
    return;
  }

  res.render("edit", { user: rows[0], error: "", username: rows[0].username });
});
```

---

## 📖 Chapter 12: Update Route
The form asks for the password. The username changes only if it matches:
```javascript
if (password !== user.password) {
  showError("Wrong password.");
  return;
}

try {
  await pool.query("UPDATE user SET username = ? WHERE id = ?", [username, user.id]);
} catch (error) {
  if (error.code !== "ER_DUP_ENTRY") throw error;
  showError("That username is taken.");
  return;
}

res.redirect(303, "/users");
```

`ER_DUP_ENTRY` is the error MySQL raises when a `UNIQUE` column would get a duplicate value.

> [!WARNING]
> This practice app stores passwords as plain text because Faker made them up. A real app stores only a **hash**, using a library such as `bcrypt`, and also needs login sessions and CSRF protection.

---

## 📊 Comparison Table: Array vs Database

| Feature | Array (Part 4) | MySQL (Part 5) |
|---|---|---|
| **Survives a restart** | ❌ No | ✅ Yes |
| **Find one item** | `posts.find(...)` | `SELECT ... WHERE id = ?` |
| **Add** | `posts.push(...)` | `INSERT INTO ...` |
| **Change** | `post.content = ...` | `UPDATE ... SET ...` |
| **Remove** | `posts.splice(...)` | `DELETE FROM ...` |
| **Rules enforced** | Only in your code | Constraints in the table too |
