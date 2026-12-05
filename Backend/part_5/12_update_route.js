const path = require("node:path");
const express = require("express");
const methodOverride = require("method-override");
const pool = require("./db");

const app = express();
const port = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method"));

const readText = (value, maxLength) => {
  const text = typeof value === "string" ? value.trim() : "";
  return text.length <= maxLength ? text : "";
};

const findUser = async id => {
  const [rows] = await pool.query("SELECT id, username, password FROM user WHERE id = ?", [id]);
  return rows[0];
};

app.get("/", async (req, res) => {
  const [rows] = await pool.query("SELECT COUNT(*) AS count FROM user");
  res.render("home", { count: rows[0].count });
});

app.get("/users", async (req, res) => {
  const [users] = await pool.query("SELECT id, username, email FROM user ORDER BY username");
  res.render("users", { users });
});

app.get("/users/:id/edit", async (req, res) => {
  const user = await findUser(req.params.id);

  if (!user) {
    res.status(404).render("not_found");
    return;
  }

  res.render("edit", { user, error: "", username: user.username });
});

app.patch("/users/:id", async (req, res) => {
  const user = await findUser(req.params.id);

  if (!user) {
    res.status(404).render("not_found");
    return;
  }

  const username = readText(req.body?.username, 50);
  const password = typeof req.body?.password === "string" ? req.body.password : "";
  const showError = error => res.status(400).render("edit", { user, error, username });

  if (!username) {
    showError("Enter a username up to 50 characters.");
    return;
  }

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
});

app.listen(port, error => {
  if (error) {
    console.error(`Could not start the server: ${error.message}`);
    process.exitCode = 1;
    return;
  }

  console.log(`Server running: http://localhost:${port}`);
});
