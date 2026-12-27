const path = require("node:path");
const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

console.log("process" , process.cwd())
console.log("dirname ", __dirname)
console.log("path.join" , path.join(__dirname, "public"))

app.get("/", (req, res) => {
  res.render("static_page", { likes: 10 });
});

app.listen(port, error => {
  if (error) {
    console.error(`Could not start the server: ${error.message}`);
    process.exitCode = 1;
    return;
  }

  console.log(`Static files: http://localhost:${port}`);
});
