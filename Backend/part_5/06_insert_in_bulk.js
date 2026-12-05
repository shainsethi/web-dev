const { faker } = require("@faker-js/faker");
const pool = require("./db");

const getRandomUser = () => [
  faker.string.uuid(),
  faker.internet.username(),
  faker.internet.email(),
  faker.internet.password(),
];

const main = async () => {
  const users = Array.from({ length: 100 }, getRandomUser);
  const sql = "INSERT INTO user (id, username, email, password) VALUES ?";

  try {
    const [result] = await pool.query(sql, [users]);
    console.log(`Inserted ${result.affectedRows} users`);
  } finally {
    await pool.end();
  }
};

main().catch(error => {
  console.error(`Database error: ${error.message}`);
  process.exitCode = 1;
});
