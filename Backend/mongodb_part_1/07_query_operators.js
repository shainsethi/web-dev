db = db.getSiblingDB("college");

const names = filter => db.student.find(filter).toArray().map(student => student.name);

console.log("Above 85:", names({ marks: { $gt: 85 } }));
console.log("80 to 93:", names({ marks: { $gte: 80, $lte: 93 } }));
console.log("Not Delhi:", names({ city: { $ne: "Delhi" } }));
console.log("Delhi or Pune:", names({ city: { $in: ["Delhi", "Pune"] } }));
console.log("Not in either:", names({ city: { $nin: ["Delhi", "Pune"] } }));
console.log("Above 90 or Pune:", names({ $or: [{ marks: { $gt: 90 } }, { city: "Pune" }] }));
console.log("Delhi and above 80:", names({ $and: [{ city: "Delhi" }, { marks: { $gt: 80 } }] }));
