const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
  skills: [String],
  address: {
    city: String,
    pin: String,
  },
});

for (const [path, type] of Object.entries(userSchema.paths)) {
  console.log(`${path}: ${type.instance}`);
}
