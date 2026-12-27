const User = require("./models/user");

const seedUsers = async () => {
  await User.deleteMany({});
  return User.insertMany([
    { name: "Riya", email: "riya@example.com", age: 20 },
    { name: "Arjun", email: "arjun@example.com", age: 34 },
    { name: "Mira", email: "mira@example.com", age: 47 },
    { name: "Kabir", email: "kabir@example.com", age: 52 },
  ]);
};

module.exports = seedUsers;
