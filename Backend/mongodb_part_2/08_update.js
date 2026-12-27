const mongoose = require("mongoose");
const connect = require("./db");
const User = require("./models/user");
const seedUsers = require("./seed_users");

const main = async () => {
  await connect();
  await seedUsers();

  const one = await User.updateOne({ name: "Riya" }, { age: 21 });
  console.log("updateOne:", one.matchedCount, "matched,", one.modifiedCount, "changed");
  console.log("Email kept:", (await User.findOne({ name: "Riya" })).email);

  const many = await User.updateMany({ age: { $gt: 40 } }, { $inc: { age: 1 } });
  console.log("updateMany:", many.matchedCount, "matched,", many.modifiedCount, "changed");

  const missing = await User.updateOne({ name: "Nobody" }, { age: 50 });
  console.log("No match:", missing.matchedCount, "matched");
};

main()
  .catch(error => {
    console.error(`Database error: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
