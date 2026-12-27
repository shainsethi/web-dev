db = db.getSiblingDB("college");

const names = cursor => cursor.toArray().map(student => student.name);

console.log("All:", names(db.student.find()));
console.log("Delhi:", names(db.student.find({ city: "Delhi" })));
console.log("Delhi and 96:", names(db.student.find({ city: "Delhi", marks: 96 })));
console.log("First in Mumbai:", db.student.findOne({ city: "Mumbai" }));
console.log("No match:", db.student.findOne({ city: "Goa" }));
console.log("Only names and marks:", db.student.find({ city: "Mumbai" }, { _id: 0, name: 1, marks: 1 }).toArray());
console.log("Top two:", names(db.student.find().sort({ marks: -1 }).limit(2)));
