db = db.getSiblingDB("college");

db.profile.drop();
db.profile.insertMany([
  { name: "Riya", performance: { marks: 88, grade: "B" }, skills: ["HTML", "CSS"] },
  { name: "Arjun", performance: { marks: 93, grade: "A" }, skills: ["Node", "MongoDB"] },
]);

const names = filter => db.profile.find(filter).toArray().map(profile => profile.name);

console.log("Nested field:", names({ "performance.marks": { $gt: 90 } }));
console.log("Partial object:", names({ performance: { grade: "A" } }));
console.log("Array contains:", names({ skills: "CSS" }));

db.profile.updateOne({ name: "Riya" }, { $set: { "performance.grade": "A" }, $push: { skills: "JavaScript" } });
console.log("Updated:", db.profile.findOne({ name: "Riya" }));
