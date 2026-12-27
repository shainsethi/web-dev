const mongoose = require("mongoose");
const connect = require("./db");
const User = require("./models/user");
const seedUsers = require("./seed_users");

const main = async () => {
  await connect();
  const [riya] = await seedUsers();

  const before = await User.findOneAndUpdate({ name: "Arjun" }, { age: 35 });
  console.log("Default returns old age:", before.age);

  const after = await User.findOneAndUpdate({ name: "Arjun" }, { age: 36 }, { returnDocument: "after" });
  console.log("With returnDocument after:", after.age);

  const byId = await User.findByIdAndUpdate(riya._id, { age: 22 }, { returnDocument: "after" });
  console.log("By id:", byId.name, byId.age);

  const missing = await User.findOneAndUpdate({ name: "Nobody" }, { age: 50 });
  console.log("No match:", missing);
};

main()
  .catch(error => {
    console.error(`Database error: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
