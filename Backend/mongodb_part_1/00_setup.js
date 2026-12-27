db = db.getSiblingDB("college");

db.student.drop();
db.student.insertMany([
  { name: "Riya", marks: 78, city: "Delhi" },
  { name: "Arjun", marks: 93, city: "Mumbai" },
  { name: "Mira", marks: 85, city: "Mumbai" },
  { name: "Kabir", marks: 96, city: "Delhi" },
  { name: "Sana", marks: 12, city: "Pune" },
  { name: "Dev", marks: 82, city: "Delhi" },
]);

console.log("Students ready:", db.student.countDocuments());
