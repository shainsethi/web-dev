db = db.getSiblingDB("college");

db.student.drop();

const result = db.student.insertOne({ name: "Riya", marks: 78, city: "Delhi" });
console.log("Result:", result);
console.log("Saved:", db.student.findOne({ _id: result.insertedId }));

db.student.insertOne({ _id: 101, name: "Arjun" });

try {
  db.student.insertOne({ _id: 101, name: "Mira" });
} catch (error) {
  console.log("Duplicate _id code:", error.code);
}

console.log("Total:", db.student.countDocuments());
