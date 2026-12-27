const mongoose = require("mongoose");
const connect = require("./db");
const Book = require("./models/book");

const main = async () => {
  await connect();
  await Book.init();
  await Book.deleteMany({});

  const { _id } = await Book.create({ title: "Safe Updates", isbn: "c-301", price: 500 });

  await Book.findByIdAndUpdate(_id, { price: -50 });
  console.log("Without validators:", (await Book.findById(_id)).price);

  await Book.findByIdAndUpdate(_id, { price: 500 });

  try {
    await Book.findByIdAndUpdate(_id, { price: -50 }, { runValidators: true });
  } catch (error) {
    console.log("Error type:", error.name);

    for (const problem of Object.values(error.errors)) {
      console.log(`${problem.path}: ${problem.message}`);
    }
  }

  console.log("With validators:", (await Book.findById(_id)).price);
};

main()
  .catch(error => {
    console.error(`Database error: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
