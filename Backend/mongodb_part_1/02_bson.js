db = db.getSiblingDB("college");

const student = {
  name: "Riya",
  age: 20,
  average: 81.5,
  active: true,
  joined: new Date("2026-01-15"),
  skills: ["HTML", "CSS"],
};

db.bson_demo.drop();
db.bson_demo.insertOne(student);

const [types] = db.bson_demo.aggregate([
  {
    $project: {
      _id: { $type: "$_id" },
      name: { $type: "$name" },
      age: { $type: "$age" },
      average: { $type: "$average" },
      active: { $type: "$active" },
      joined: { $type: "$joined" },
      skills: { $type: "$skills" },
    },
  },
]).toArray();

console.log("BSON types:", types);
console.log("Date in JSON:", typeof JSON.parse(JSON.stringify(student)).joined);
console.log("Date in BSON:", db.bson_demo.findOne().joined instanceof Date);

db.bson_demo.drop();
