const mongoose = require("mongoose");
const connect = require("./db");
const Book = require("./models/book");

const main = async () => {
  await connect();
  await Book.init();
  await Book.deleteMany({});

  const book = await Book.create({ title: "Clean Notes", isbn: "a-101", price: "450", pages: 200 });
  console.log("Price type:", typeof book.price);
  console.log("Unknown field kept?", "pages" in book.toObject());

  try {
    await Book.create({ isbn: "a-102", price: "cheap" });
  } catch (error) {
    console.log("Error type:", error.name);
    console.log("Title problem:", error.errors.title.kind);
    console.log("Price problem:", error.errors.price.name);
  }

  console.log("Books saved:", await Book.countDocuments());
};

main()
  .catch(error => {
    console.error(`Database error: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
