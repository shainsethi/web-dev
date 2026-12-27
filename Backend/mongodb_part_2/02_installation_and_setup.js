const mongoose = require("mongoose");
const connect = require("./db");

const main = async () => {
  await connect();
  console.log("Mongoose version:", mongoose.version);
  console.log("Connected to:", mongoose.connection.name);
};

main()
  .catch(error => {
    console.error(`Database error: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
