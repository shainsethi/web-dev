const path = require("node:path");
const express = require("express");
const pool = require("./db");

const app = express();
const port = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", async (req, res) => {
  const [rows] = await pool.query("SELECT COUNT(*) AS count FROM user");
  res.render("home", { count: rows[0].count });
});

app.get("/users", async (req, res) => {
  const [users] = await pool.query("SELECT id, username, email FROM user ORDER BY username");
  res.render("users", { users });
});

app.get("/users/:id/edit", async (req, res) => {
  const [rows] = await pool.query("SELECT id, username FROM user WHERE id = ?", [req.params.id]);

  if (rows.length === 0) {
    res.status(404).render("not_found");
    return;
  }

  res.render("edit", { user: rows[0], error: "", username: rows[0].username });
});

app.listen(port, error => {
  if (error) {
    console.error(`Could not start the server: ${error.message}`);
    process.exitCode = 1;
    return;
  }

  console.log(`Server running: http://localhost:${port}`);
});
