const mongoose = require("mongoose");
const connect = require("./db");
const User = require("./models/user");
const seedUsers = require("./seed_users");

const names = users => users.map(user => user.name);

const main = async () => {
  await connect();
  const [riya] = await seedUsers();

  console.log("All:", names(await User.find({})));
  console.log("Above 40:", names(await User.find({ age: { $gt: 40 } })));
  console.log("First above 40:", (await User.findOne({ age: { $gt: 40 } })).name);
  console.log("By id:", (await User.findById(riya._id)).name);
  console.log("No match:", await User.findOne({ name: "Nobody" }));
  console.log("Oldest two:", names(await User.find().sort({ age: -1 }).limit(2)));
  console.log("Plain objects:", await User.find({ name: "Riya" }).select("name age -_id").lean());
};

main()
  .catch(error => {
    console.error(`Database error: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
