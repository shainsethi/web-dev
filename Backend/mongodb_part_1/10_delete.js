db = db.getSiblingDB("college");

const count = () => db.student.countDocuments();
console.log("Start:", count());

const one = db.student.deleteOne({ name: "Sana" });
console.log("deleteOne:", one.deletedCount, "deleted,", count(), "left");

const many = db.student.deleteMany({ city: "Mumbai" });
console.log("deleteMany:", many.deletedCount, "deleted,", count(), "left");

const all = db.student.deleteMany({});
console.log("Empty filter:", all.deletedCount, "deleted,", count(), "left");

console.log("Collection dropped:", db.student.drop());
