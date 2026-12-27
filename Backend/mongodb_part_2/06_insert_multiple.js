const mongoose = require("mongoose");
const connect = require("./db");
const User = require("./models/user");

const main = async () => {
  await connect();
  await User.deleteMany({});

  const users = await User.insertMany([
    { name: "Riya", email: "riya@example.com", age: 20 },
    { name: "Arjun", email: "arjun@example.com", age: 34 },
    { name: "Mira", email: "mira@example.com", age: 47 },
  ]);

  console.log("Inserted:", users.map(user => user.name));
  console.log("Total:", await User.countDocuments());
};

main()
  .catch(error => {
    console.error(`Database error: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
