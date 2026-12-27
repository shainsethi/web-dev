const mongoose = require("mongoose");
const connect = require("./db");
const User = require("./models/user");
const seedUsers = require("./seed_users");

const main = async () => {
  await connect();
  const [riya] = await seedUsers();

  const one = await User.deleteOne({ name: "Arjun" });
  console.log("deleteOne:", one.deletedCount);

  const deleted = await User.findByIdAndDelete(riya._id);
  console.log("findByIdAndDelete returned:", deleted.name);

  const many = await User.deleteMany({ age: { $gt: 40 } });
  console.log("deleteMany:", many.deletedCount);

  console.log("Left:", await User.countDocuments());
};

main()
  .catch(error => {
    console.error(`Database error: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
