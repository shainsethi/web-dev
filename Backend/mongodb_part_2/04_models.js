const mongoose = require("mongoose");
const connect = require("./db");
const User = require("./models/user");

const main = async () => {
  await connect();
  console.log("Model name:", User.modelName);
  console.log("Collection name:", User.collection.name);

  const user = new User({ name: "Riya", age: "20", nickname: "Ri" });
  console.log("Document:", user.toObject());
  console.log("Age type:", typeof user.age);
  console.log("Saved yet?", !user.isNew);
};

main()
  .catch(error => {
    console.error(`Database error: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
