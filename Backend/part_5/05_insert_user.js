const { faker } = require("@faker-js/faker");
const pool = require("./db");

const main = async () => {
  const sql = "INSERT INTO user (id, username, email, password) VALUES (?, ?, ?, ?)";
  const user = [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];

  try {
    const [result] = await pool.query(sql, user);
    console.log(`Inserted ${result.affectedRows} user: ${user[1]}`);
  } finally {
    await pool.end();
  }
};

main().catch(error => {
  console.error(`Database error: ${error.message}`);
  process.exitCode = 1;
});
