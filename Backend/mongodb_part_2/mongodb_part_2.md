# MongoDB with Mongoose (MongoDB Part 2 Study Guide)

This study guide explains how to use MongoDB from Node with Mongoose, matching the lessons in this directory.

Start your MongoDB server first. [MongoDB Part 1](../mongodb_part_1/mongodb_part_1.md) explains how. Then run this once from the `Backend/mongodb_part_2/` folder:
```bash
npm install
```

Run any lesson with Node, in any order:
```bash
node 02_installation_and_setup.js
```

> [!WARNING]
> Lessons clear the `users` and `books` collections in a database named `mongoose_lessons`. If you set `MONGO_URL` to another server, end it with a practice database name.

> [!NOTE]
> These lessons use **Mongoose 9**. Callbacks such as `user.save((err) => ...)` in older tutorials no longer work. Use `async` and `await`.

---

## 📖 Chapter 1: What is Mongoose?
**Mongoose** is an **ODM** (Object Data Modeling) library. It connects Node to MongoDB and lets you work with JavaScript objects.

MongoDB accepts any document. Mongoose adds rules in your code:

*   A fixed **shape** for your documents.
*   **Type conversion**, such as `"20"` to `20`.
*   **Validation** before data is saved.

```text
Node code → Mongoose → MongoDB driver → MongoDB server
```

---

## 📖 Chapter 2: Installation & Setup
```bash
npm install mongoose
```

`db.js` holds the connection, so every lesson can share it:
```javascript
const mongoose = require("mongoose");

const url = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/mongoose_lessons";

const connect = () => mongoose.connect(url, { serverSelectionTimeoutMS: 5000 });

module.exports = connect;
```

| Part of the URL | Meaning |
|---|---|
| `mongodb://` | Protocol |
| `127.0.0.1` | Server address, your own computer |
| `27017` | Default MongoDB port |
| `mongoose_lessons` | Database name |

> [!TIP]
> Use `127.0.0.1` instead of `localhost`. Some computers turn `localhost` into an IPv6 address that MongoDB is not listening on.

Each lesson ends with `mongoose.disconnect()`. Without it, the open connection keeps Node running. A web server stays connected instead.

---

## 📖 Chapter 3: Schema
A **schema** describes the shape of a document:
```javascript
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
```

Common types are `String`, `Number`, `Boolean`, `Date`, `ObjectId`, and arrays.

---

## 📖 Chapter 4: Models
A **model** is a class built from a schema. You use it to read and write one collection:
```javascript
const User = mongoose.model("User", userSchema);

const user = new User({ name: "Riya", age: "20" });
```

*   Name models in the **singular** with a capital letter.
*   Mongoose makes the collection name lowercase and plural: `User` → `users`.
*   `new User(...)` creates a document in memory. It is **not saved** yet.
*   Fields that are not in the schema are dropped.

---

## 📖 Chapter 5: Insert in Mongoose
```javascript
const riya = new User({ name: "Riya", email: "riya@example.com", age: 20 });
await riya.save();
```

Or do both steps at once:
```javascript
const arjun = await User.create({ name: "Arjun", email: "arjun@example.com", age: 34 });
```

Calling `save()` again on the same document updates it.

---

## 📖 Chapter 6: Insert Multiple
```javascript
const users = await User.insertMany([
  { name: "Riya", email: "riya@example.com", age: 20 },
  { name: "Arjun", email: "arjun@example.com", age: 34 },
]);
```

`insertMany()` validates every document, then sends them all in one operation.

---

## 📖 Chapter 7: Find in Mongoose
```javascript
await User.find({});
await User.find({ age: { $gt: 40 } });
await User.findOne({ age: { $gt: 40 } });
await User.findById(id);
```

| Method | Returns | When nothing matches |
|---|---|---|
| `find()` | An array | `[]` |
| `findOne()` | One document | `null` |
| `findById()` | One document | `null` |

*   The operators are the same as in the Mongo shell.
*   `.sort()`, `.limit()`, and `.select()` can be chained.
*   `.lean()` returns plain objects, which is faster when you only read.

> [!WARNING]
> Check for `null` before using a result from `findOne()` or `findById()`.

---

## 📖 Chapter 8: Update in Mongoose
```javascript
const result = await User.updateOne({ name: "Riya" }, { age: 21 });
await User.updateMany({ age: { $gt: 40 } }, { $inc: { age: 1 } });
```

*   These return **counts**, not documents: `matchedCount` and `modifiedCount`.
*   Mongoose wraps plain fields in `$set`, so `{ age: 21 }` changes only `age`.

---

## 📖 Chapter 9: FindAndUpdate
Use these when you need the **document** back:
```javascript
await User.findOneAndUpdate({ name: "Arjun" }, { age: 35 });
await User.findByIdAndUpdate(id, { age: 22 }, { returnDocument: "after" });
```

> [!IMPORTANT]
> By default you get the document as it was **before** the update. Add `{ returnDocument: "after" }` for the new version. Older tutorials write `{ new: true }`, which is now deprecated.

---

## 📖 Chapter 10: Delete in Mongoose
```javascript
await User.deleteOne({ name: "Arjun" });
await User.deleteMany({ age: { $gt: 40 } });
await User.findByIdAndDelete(id);
```

*   `deleteOne()` and `deleteMany()` return a `deletedCount`.
*   `findByIdAndDelete()` and `findOneAndDelete()` return the deleted document.

> [!WARNING]
> `deleteMany({})` removes **every** document in the collection.

---

## 📖 Chapter 11: Schema Validations
Replace the plain type with an object to add rules:
```javascript
const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  price: { type: Number, required: true },
});
```

| Input for `price` | Result |
|---|---|
| `450` | ✅ Saved |
| `"450"` | ✅ Converted to `450` |
| `"cheap"` | ❌ `CastError` |
| Missing | ❌ `required` error |

`save()`, `create()`, and `insertMany()` check the rules first. Invalid data throws a `ValidationError`, and nothing is saved.

---

## 📖 Chapter 12: SchemaType Options

| Option | Works on | What it does |
|---|---|---|
| `required` | All | The field must have a value |
| `default` | All | Value to use when missing |
| `immutable` | All | Cannot change after creation |
| `unique` | All | Creates a unique index |
| `enum` | String, Number | Allows only listed values |
| `min` / `max` | Number, Date | Smallest and largest value |
| `minLength` / `maxLength` | String | Shortest and longest text |
| `lowercase` / `uppercase` / `trim` | String | Cleans the text before saving |
| `match` | String | Must match a regular expression |

```javascript
const bookSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxLength: 60 },
  author: { type: String, default: "Unknown" },
  isbn: { type: String, unique: true, uppercase: true, immutable: true },
  category: { type: String, enum: ["fiction", "non-fiction"], lowercase: true },
  genres: [String],
});
```

> [!WARNING]
> `unique` is **not** a validator. MongoDB enforces it with an index, so a duplicate gives error code `11000` instead of a `ValidationError`.

---

## 📖 Chapter 13: Validation in Updation & Errors
Update methods **skip** validation unless you ask for it:
```javascript
await Book.findByIdAndUpdate(id, { price: -50 });                          // ❌ saves -50
await Book.findByIdAndUpdate(id, { price: -50 }, { runValidators: true }); // ✅ throws
```

Add your own message as the second item of an array:
```javascript
price: { type: Number, required: true, min: [1, "Price must be at least 1"] }
```

Read each problem from `error.errors`:
```javascript
try {
  await Book.findByIdAndUpdate(id, { price: -50 }, { runValidators: true });
} catch (error) {
  for (const problem of Object.values(error.errors)) {
    console.log(`${problem.path}: ${problem.message}`);
  }
}
```

> [!TIP]
> Another safe way is to load the document, change it, and call `save()`. That always runs validation.

---

## 📊 Comparison Table: Update Methods

| Feature | `updateOne()` | `findByIdAndUpdate()` | Change and `save()` |
|---|---|---|---|
| **Returns** | Counts | Document | Document |
| **Validates by default** | ❌ No | ❌ No | ✅ Yes |
| **Database calls** | One | One | Two |
| **Best for** | Quick changes | Updating by id | Changes that need full validation |

### Schema vs Model vs Document

| Term | What it is | Example |
|---|---|---|
| **Schema** | The rules | `new mongoose.Schema({...})` |
| **Model** | A class for one collection | `mongoose.model("User", userSchema)` |
| **Document** | One record | `new User({...})` |
