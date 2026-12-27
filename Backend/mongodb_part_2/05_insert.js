const mongoose = require("mongoose");
const connect = require("./db");
const User = require("./models/user");

const main = async () => {
  await connect();
  await User.deleteMany({});

  const riya = new User({ name: "Riya", email: "riya@example.com", age: 20 });
  console.log("Before save:", await User.countDocuments());

  await riya.save();
  console.log("After save:", await User.countDocuments());

  riya.age = 21;
  await riya.save();
  console.log("Saved again:", (await User.findById(riya._id)).age);

  const arjun = await User.create({ name: "Arjun", email: "arjun@example.com", age: 34 });
  console.log("Created:", arjun.name, "Total:", await User.countDocuments());
};

main()
  .catch(error => {
    console.error(`Database error: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
