const mysql = require("mysql2/promise");

const main = async () => {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || "node_sql_app",
  });

  try {
    const [rows] = await connection.query("SHOW TABLES");
    console.log(rows);
  } finally {
    await connection.end();
  }
};

main().catch(error => {
  console.error(`Database error: ${error.message}`);
  process.exitCode = 1;
});
