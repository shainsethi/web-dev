db = db.getSiblingDB("college");

const one = db.student.updateOne({ name: "Riya" }, { $set: { marks: 88 } });
console.log("updateOne:", one.matchedCount, "matched,", one.modifiedCount, "changed");

const many = db.student.updateMany({ city: "Delhi" }, { $inc: { marks: 1 } });
console.log("updateMany:", many.matchedCount, "matched,", many.modifiedCount, "changed");

const missing = db.student.updateOne({ name: "Nobody" }, { $set: { marks: 50 } });
console.log("No match:", missing.matchedCount, "matched");

db.student.updateOne({ name: "Sana" }, { $unset: { city: "" } });
console.log("City removed:", db.student.findOne({ name: "Sana" }));

db.student.replaceOne({ name: "Dev" }, { name: "Dev", status: "Transferred" });
console.log("Replaced:", db.student.findOne({ name: "Dev" }));
