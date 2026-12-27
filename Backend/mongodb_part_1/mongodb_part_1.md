# MongoDB Shell & CRUD (MongoDB Part 1 Study Guide)

This study guide introduces MongoDB through its shell, matching the lessons in this directory.

You need a running MongoDB server and **mongosh**, the shell that talks to it. The MongoDB Docker image includes both. Run this once from the `Backend/mongodb_part_1/` folder:
```bash
docker run -d --name mongodb -p 127.0.0.1:27017:27017 -v mongodb_data:/data/db -v "$PWD":/lessons:ro,z -w /lessons docker.io/library/mongo:8
```

Then run a lesson file:
```bash
docker exec mongodb mongosh --quiet 01_mongo_shell.js
```

After a computer restart, start the server again with `docker start mongodb`.

To install MongoDB and mongosh without Docker, follow the [official installation guide](https://www.mongodb.com/docs/manual/installation/). Then run lessons with `mongosh --quiet 01_mongo_shell.js`.

Lessons 6, 7, 8, and 10 need sample students. Run the setup file first, and run it again whenever you want to reset them:
```bash
docker exec mongodb mongosh --quiet 00_setup.js
```

> [!WARNING]
> These lessons use a database named `college` and replace its `student`, `course`, `profile`, and `bson_demo` collections. Do not run them on a database that holds real data.

---

## 📖 Chapter 1: The Mongo Shell
**mongosh** lets you type commands straight to MongoDB. It runs JavaScript, so variables, arrays, and functions all work. Open it with:

```bash
docker exec -it mongodb mongosh
```

| Command | What it does |
|---|---|
| `show dbs` | List all databases |
| `use college` | Switch to a database |
| `db` | Show the current database |
| `show collections` | List collections in the current database |
| `cls` | Clear the screen |
| `exit` | Leave the shell |

> [!NOTE]
> `use` and `show` only work when you type them in the shell. Lesson files use `db.getSiblingDB("college")` in place of `use college`.

A new database does not appear in `show dbs` until you store something in it.

---

## 📖 Chapter 2: How We Store Data (BSON)
You write documents that look like JSON. MongoDB stores them as **BSON** (Binary JSON).

| Feature | JSON | BSON |
|---|---|---|
| **Format** | Text | Binary |
| **Readable by people** | ✅ Yes | ❌ No |
| **Date type** | ❌ No, dates become strings | ✅ Yes |
| **Number types** | One | Integers, doubles, and decimals |
| **ObjectId** | ❌ No | ✅ Yes |

```javascript
db.bson_demo.insertOne({ name: "Riya", age: 20, joined: new Date("2026-01-15") });
```

> [!IMPORTANT]
> Save dates with `new Date(...)`, not as plain strings. Real dates sort and compare correctly.

---

## 📖 Chapter 3: Document & Collection
*   A **document** is one record, written as field and value pairs.
*   A **collection** is a group of documents.

| SQL | MongoDB |
|---|---|
| Database | Database |
| Table | Collection |
| Row | Document |
| Column | Field |

```javascript
db.course.insertOne({ title: "Web Development", weeks: 24 });
db.course.insertOne({ title: "Databases", topics: ["SQL", "MongoDB"] });
```

*   MongoDB creates the collection on the first insert.
*   Documents in one collection can have **different fields**.

> [!WARNING]
> A spelling mistake creates a new collection instead of an error. `db.studnet.insertOne(...)` works and saves to the wrong place.

---

## 📖 Chapter 4: INSERT in DB (insertOne)
```javascript
db.student.insertOne({ name: "Riya", marks: 78, city: "Delhi" });
```

```javascript
{ acknowledged: true, insertedId: ObjectId('...') }
```

*   Every document needs a unique `_id`.
*   If you leave it out, MongoDB creates an **ObjectId** for you.
*   Inserting the same `_id` twice fails with error code `11000`.

---

## 📖 Chapter 5: INSERT in DB (insertMany)
Pass an **array** of documents:
```javascript
db.student.insertMany([
  { name: "Riya", marks: 78, city: "Delhi" },
  { name: "Arjun", marks: 93, city: "Mumbai" },
  { name: "Mira", marks: 85 },
]);
```

> [!NOTE]
> By default, `insertMany` stops at the first error. Documents before that point are already saved.

---

## 📖 Chapter 6: FIND in DB
```javascript
db.student.find();
db.student.find({ city: "Delhi" });
db.student.find({ city: "Delhi", marks: 96 });
db.student.findOne({ city: "Mumbai" });
```

| Method | Returns | When nothing matches |
|---|---|---|
| `find()` | A cursor over every match | An empty result |
| `findOne()` | The first matching document | `null` |

*   Several fields in one filter mean **AND**.
*   A **projection** picks the fields to return: `find({}, { _id: 0, name: 1 })`.
*   Chain `sort({ marks: -1 })` for highest first, and `limit(2)` to cap the results.

---

## 📖 Chapter 7: Query Operators
```javascript
db.student.find({ marks: { $gt: 85 } });
db.student.find({ city: { $in: ["Delhi", "Pune"] } });
db.student.find({ $or: [{ marks: { $gt: 90 } }, { city: "Pune" }] });
```

| Operator | Meaning | SQL |
|---|---|---|
| `$eq` / `$ne` | Equal / not equal | `=` / `!=` |
| `$gt` / `$gte` | Greater than / or equal | `>` / `>=` |
| `$lt` / `$lte` | Less than / or equal | `<` / `<=` |
| `$in` / `$nin` | In a list / not in a list | `IN` / `NOT IN` |
| `$or` / `$and` | Any condition / every condition | `OR` / `AND` |

> [!TIP]
> Comparison operators go **inside** a field. `$or` and `$and` go **outside** and take an array.

> [!NOTE]
> `$ne` and `$nin` also match documents that do not have the field at all.

---

## 📖 Chapter 8: UPDATE in DB
An update takes a **filter** and a **change**:
```javascript
db.student.updateOne({ name: "Riya" }, { $set: { marks: 88 } });
db.student.updateMany({ city: "Delhi" }, { $inc: { marks: 1 } });
```

| Operator | What it does |
|---|---|
| `$set` | Change a field, or add it |
| `$inc` | Add to a number |
| `$unset` | Remove a field |
| `$push` | Add an item to an array |

> [!WARNING]
> `replaceOne()` swaps the **whole document** and keeps only `_id`. Use `$set` to change a few fields.

When nothing matches, `matchedCount` is `0` and there is no error, so check it.

---

## 📖 Chapter 9: Nesting
A document can hold objects and arrays:
```javascript
db.profile.insertOne({
  name: "Riya",
  performance: { marks: 88, grade: "B" },
  skills: ["HTML", "CSS"],
});
```

Reach inside with **dot notation**, in quotes:
```javascript
db.profile.find({ "performance.marks": { $gt: 80 } });  // ✅ matches
db.profile.find({ performance: { grade: "B" } });       // ❌ no match
db.profile.find({ skills: "CSS" });                     // ✅ array contains CSS
```

> [!IMPORTANT]
> Filtering with a whole object needs an **exact** match, including every field and their order. Use dot notation instead.

---

## 📖 Chapter 10: DELETE in DB
```javascript
db.student.deleteOne({ name: "Sana" });
db.student.deleteMany({ city: "Mumbai" });
```

| Command | Removes |
|---|---|
| `deleteOne(filter)` | The first match |
| `deleteMany(filter)` | Every match |
| `deleteMany({})` | Every document, but keeps the collection |
| `db.student.drop()` | The whole collection |
| `db.dropDatabase()` | The whole current database |

> [!WARNING]
> There is no undo. Run `find()` with the same filter first to see what will be deleted.

---

## 📊 Comparison Table: SQL vs MongoDB Commands

| Action | SQL | MongoDB |
|---|---|---|
| **Create** | `INSERT INTO student ...` | `db.student.insertOne({...})` |
| **Read** | `SELECT * FROM student` | `db.student.find()` |
| **Filter** | `WHERE city = 'Delhi'` | `find({ city: "Delhi" })` |
| **Update** | `UPDATE student SET ...` | `updateMany(filter, { $set: {...} })` |
| **Delete** | `DELETE FROM student WHERE ...` | `deleteMany(filter)` |
| **Sort** | `ORDER BY marks DESC` | `.sort({ marks: -1 })` |
| **Limit** | `LIMIT 2` | `.limit(2)` |

### One vs Many

| Feature | `...One()` | `...Many()` |
|---|---|---|
| **Insert takes** | One object | An array of objects |
| **Update affects** | First match | Every match |
| **Delete affects** | First match | Every match |
