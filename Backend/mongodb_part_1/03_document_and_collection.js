db = db.getSiblingDB("college");

db.course.drop();
console.log("Before insert:", db.getCollectionNames().includes("course"));

db.course.insertOne({ title: "Web Development", weeks: 24 });
db.course.insertOne({ title: "Databases", topics: ["SQL", "MongoDB"] });

console.log("After insert:", db.getCollectionNames().includes("course"));
console.log("Documents:", db.course.find().toArray());
