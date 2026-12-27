const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxLength: 60 },
  author: { type: String, default: "Unknown" },
  isbn: { type: String, unique: true, uppercase: true, immutable: true },
  price: { type: Number, required: true, min: [1, "Price must be at least 1"] },
  discount: { type: Number, default: 0, min: 0, max: 90 },
  category: { type: String, enum: ["fiction", "non-fiction"], lowercase: true },
  genres: [String],
});

module.exports = mongoose.model("Book", bookSchema);
