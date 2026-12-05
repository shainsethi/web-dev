const express = require("express");
const pool = require("./db");

const app = express();
const port = process.env.PORT || 3000;

app.get("/", async (req, res) => {
  const [rows] = await pool.query("SELECT COUNT(*) AS count FROM user");
  res.send(`There are ${rows[0].count} users`);
});

app.listen(port, error => {
  if (error) {
    console.error(`Could not start the server: ${error.message}`);
    process.exitCode = 1;
    return;
  }

  console.log(`Server running: http://localhost:${port}`);
});
