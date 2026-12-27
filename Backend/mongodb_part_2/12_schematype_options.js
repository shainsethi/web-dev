const mongoose = require("mongoose");
const connect = require("./db");
const Book = require("./models/book");

const main = async () => {
  await connect();
  await Book.init();
  await Book.deleteMany({});

  const book = await Book.create({
    title: "  The Quiet River  ",
    isbn: "b-201",
    price: 300,
    category: "FICTION",
    genres: ["mystery", "drama"],
  });
  console.log("trim:", book.title);
  console.log("uppercase:", book.isbn);
  console.log("lowercase and enum:", book.category);
  console.log("default:", book.author, book.discount);

  book.isbn = "b-999";
  await book.save();
  console.log("immutable:", (await Book.findById(book._id)).isbn);

  const invalid = new Book({ title: "Bad Book", isbn: "b-202", price: 0, discount: 95, category: "poetry" });

  try {
    await invalid.validate();
  } catch (error) {
    console.log("Invalid fields:", Object.keys(error.errors).sort());
  }

  try {
    await Book.create({ title: "Same ISBN", isbn: "b-201", price: 200 });
  } catch (error) {
    console.log("unique:", error.code);
  }
};

main()
  .catch(error => {
    console.error(`Database error: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
