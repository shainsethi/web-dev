const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

const courses = [
  { id: 1, title: "JavaScript Basics", category: "javascript" },
  { id: 2, title: "Node.js & Express", category: "javascript" },
  { id: 3, title: "Advanced JavaScript", category: "javascript" },
  { id: 4, title: "Python for Beginners", category: "python" },
];

app.get("/", (req, res) => {
  const q = typeof req.query.q === "string" ? req.query.q.trim().toLowerCase() : "";
  const maxResults = Number(req.query.limit) || 3;
  const matches = courses
    .filter(course => course.title.toLowerCase().includes(q))
    .slice(0, maxResults);

  res.json({
    query: q,
    limit: maxResults,
    count: matches.length,
    results: matches,
  });
});

app.listen(port, error => {
  if (error) {
    console.error(`Could not start the server: ${error.message}`);
    process.exitCode = 1;
    return;
  }

  console.log(`Course search: http://localhost:${port}/?q=java&limit=2`);
});
