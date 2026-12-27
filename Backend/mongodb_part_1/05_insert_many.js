db = db.getSiblingDB("college");

db.student.drop();

const result = db.student.insertMany([
  { name: "Riya", marks: 78, city: "Delhi" },
  { name: "Arjun", marks: 93, city: "Mumbai" },
  { name: "Mira", marks: 85 },
]);

console.log("Inserted:", Object.keys(result.insertedIds).length);
console.log("Students:", db.student.find().toArray());
